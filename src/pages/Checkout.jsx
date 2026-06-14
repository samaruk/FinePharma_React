import Path from "../components/Path/Path";
import Hightlight from "../components/utilities/Hightlight/Hightlight";
import Tabs from "../components/utilities/Tabs/Tabs";
import CheckoutAddress from "../components/Checkout/CheckoutAddress/CheckoutAddress";
import CheckoutPayment from "../components/Checkout/CheckoutPayment/CheckoutPayment";
import CheckoutSummary from "../components/Checkout/CheckoutSummary/CheckoutSummary";
import {
  Fragment,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import Page from "../Page/Page";
import CheckoutContext from "../store/checkout-context";
import Popup from "../components/utilities/Popup/Popup";
import CheckoutConfirm from "../components/Checkout/CheckoutConfirm/CheckoutConfirm";
import AuthContext from "../store/auth-context";
import CartContext from "../store/cart-context";
import { sumAProperty } from "../helpers/utilies";
import OvlerlayLoader from "../components/Suspenses/OverlayLoader";
import useHttp from "../hooks/use-http";
import { postOrder } from "../lib/api";
import Alert from "../components/utilities/Alert/Alert";
import { useHistory } from "react-router";
import { endpoint } from "../lib/endpoints";
import { http } from "../services/httpService";
import AppContext from "../store/app-context";
import AddressContextProvider from "../store/AddressContextProvider";

const PATH = {
  title: "Checkout",
  address: "Home > Checkout",
};

const Checkout = () => {
  const checkoutCtx = useContext(CheckoutContext);
  const cartCtx = useContext(CartContext);
  const authCtx = useContext(AuthContext);
  const [isOrderSucceed, setIsOrderSucceed] = useState(false);
  const [addressFormIsDirty, setAddressFormIsDirty] = useState(false);
  const [activeTabIndex, setActiveTabIndex] = useState(
    checkoutCtx.activeTabIndex
  );
  const { sendRequest, status, error, data } = useHttp(postOrder);
  const [showError, setShowError] = useState(false);
  const history = useHistory();
  const [offers, setOffers] = useState([]);
  const [cashback, setCashback] = useState(0);
  const { userInfo } = useContext(AppContext);

  const tabSwitchHandler = (curIndex, prevIndex) => {};

  const beforeSwitchHandler = (isGoingForward, nextTabIndex) => {
    if (
      !checkoutCtx.summaryIsValid &&
      +nextTabIndex === 1 &&
      isGoingForward === true
    ) {
      return false;
    }

    if (
      !checkoutCtx.addressIsValid &&
      +nextTabIndex === 2 &&
      isGoingForward === true
    ) {
      alert("Please select a valid address");
      return false;
    }

    if (
      addressFormIsDirty &&
      isGoingForward !== undefined &&
      (+nextTabIndex === 0 || +nextTabIndex === 2)
    ) {
      const res = window.confirm(
        "Do you want to change tab, all changes will be lost"
      );
      if (res) {
        setActiveTabIndex(nextTabIndex);
        setAddressFormIsDirty(false);
        return true;
      }

      return false;
    }
    return true;
  };

  const addressFormDirtyCheck = useCallback(
    (isDirty) => {
      setAddressFormIsDirty(isDirty);
    },
    [setAddressFormIsDirty]
  );

  const orderHandler = (cashback) => {
    setCashback(cashback);

    const amountToBePaid =
      +cartCtx.discountedAmount +
        parseInt(checkoutCtx.deliveryCharge) -
        checkoutCtx.coupon.discountAmount ?? 0;

    const fineCash =
      amountToBePaid < userInfo.fineCash ? amountToBePaid : userInfo.fineCash;

    const orderDto = {
      TotalItem: cartCtx.products.length,
      TotalQuantity: sumAProperty(cartCtx.products, "quantity"),
      TotalAmount: cartCtx.amount,
      ShippingCharge: checkoutCtx.deliveryCharge,
      PayableAmount: amountToBePaid,
      From: "Cart Order",
      DistrictId: checkoutCtx.address.districtId,
      AddressId: checkoutCtx.address.id,
      Items: cartCtx.products.map((product) => ({
        ProductId: product.id,
        Quantity: product.quantity,
      })),
      ActivityId: window.ActivityId,
      Remarks: checkoutCtx.remarks,
      autoOrderIsActive: checkoutCtx.autoOrderIsActive,
      CoupenAmount: checkoutCtx.coupon.discountAmount || undefined,
      CouponId: checkoutCtx.coupon.id || undefined,
      ImgId: checkoutCtx.prescriptions.map((p) => p.id),
      Cashback: cashback,
      fineCash: fineCash,
    };

    sendRequest(orderDto);
  };

  useEffect(() => {
    if (status === "completed" && !error) {
      setIsOrderSucceed(true);
    }

    if (status === "completed" && error) {
      setShowError(true);
    }
  }, [status, error]);

  const closeConfirmOrderHandler = () => {
    checkoutCtx.resetCheckout();
    cartCtx.clearCart();
    setIsOrderSucceed(false);
    history.replace("/");
  };

  const alertCloseHandler = () => {
    setShowError(false);
  };

  const getOffers = useCallback(() => {
    http.post({
      url: endpoint.getOffersInOrder,
      before: () => {},
      successed: (data) => {
        setOffers(data ?? []);
      },
      failed: (data, message) => {
        setShowError({ type: "warn", text: message });
      },
      always: () => {},
      map: (data) => {
        if (!data.Data) {
          return [];
        }

        const offers = data.Data.map((item) => ({
          discount: item.Discount,
          leastAmount: item.LeastAmount,
        }));

        return offers.sort((a, b) => b.leastAmount - a.leastAmount);
      },
    });
  }, []);

  useEffect(() => {
    getOffers();
  }, [getOffers]);

  const { update } = userInfo;
  const getUserInfo = useCallback(() => {
    http.get({
      url: endpoint.getUserInfo,
      successed: (data) => {
        update(data.notificationCount, data.pendingCash, data.fineCash);
      },
      map: (data) => {
        const wishlist = {};
        let count = 0;
        data.Data.WishListId.forEach((item) => {
          wishlist[item.Id] = item.Id;
          count++;
        });

        return {
          wishlist: { ...wishlist, count },
          notificationCount: data.Data.NotificationCount.NotificationCount,
          pendingCash: data.Data.Customer.Pending,
          fineCash: data.Data.Customer.Cashback,
        };
      },
    });
  }, [update]);

  useEffect(() => {
    getUserInfo();
  }, [getUserInfo]);

  const { products } = cartCtx;
  const mapCurrentInfo = useCallback((currentProducts) => {
    let message =
      "Product price or discount has been changed, please check before procced.";
    let changeIsDetected = false;

    if (products.length > 1) {
      message =
        "Some of products' price or discount has been changed, please check before procced.";
    }

    products.forEach((p) => {
      currentProducts.forEach((cp) => {
        if (cp.Id === p.id && ((cp.UnitSalePrice - cp.Discount) !== p.MRP)) {
          changeIsDetected = true;
        }
      });
    });

    if (changeIsDetected) {
      setShowError({ type: "caution", text: message });
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Current Info
  const { updateProducts } = cartCtx;
  const getCurrentInfo = useCallback(
    (productIds) => {
      http.post({
        url: endpoint.getCurrentInfo,
        payload: {
          productIds,
        },
        successed: (data) => {
          updateProducts(data);
          mapCurrentInfo(data);
        },
        failed: (data, message) => {
          setShowError({ type: "warn", text: message });
        },
      });
    },
    [updateProducts, mapCurrentInfo]
  );

  useEffect(() => {
    const productIds = products.map((p) => p.id);
    getCurrentInfo(productIds);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [getCurrentInfo, products.length]);

  let pops = null;
  if (status === "pending" && !error) {
    pops = <OvlerlayLoader />;
  }

  return (
    <Fragment>
      <Page>
        <Path path={PATH}></Path>
        <section className="checkout">
          <div className="container mb-24">
            <Hightlight>
              <p className="t-16 t-bold t-black">
                Your shopping cart contains: {cartCtx.products.length} products
              </p>
            </Hightlight>
            <AddressContextProvider>
              <Tabs
                labels={["Summary", "Address", "Payment"]}
                onTabSwitch={tabSwitchHandler}
                onBeforeSwitch={beforeSwitchHandler}
                activeTabIndex={activeTabIndex}
                stackpoint={500}
              >
                <CheckoutSummary products={cartCtx.products} />

                <CheckoutAddress
                  userId={authCtx.user?.id}
                  addressFormDirtyCheck={addressFormDirtyCheck}
                />

                <CheckoutPayment
                  onPayOptionChange={checkoutCtx.onPayMethodChange}
                  payMethodName={checkoutCtx.payMethod}
                  onOrder={orderHandler}
                  offers={offers}
                />
              </Tabs>
            </AddressContextProvider>
          </div>
        </section>
        {pops}
      </Page>
      {showError && (
        <Alert
          type={showError.type}
          text={showError.text}
          onClose={alertCloseHandler}
        />
      )}
      {isOrderSucceed && (
        <Popup
          title={"Order Placed Successfully"}
          BodyComponent={() => (
            <CheckoutConfirm
              orderId={data.Id}
              orderNo={data.OrderNo}
              phoneNumber={authCtx.user.phone}
              cashback={cashback}
            />
          )}
          onClose={closeConfirmOrderHandler}
        ></Popup>
      )}
    </Fragment>
  );
};

export default Checkout;
