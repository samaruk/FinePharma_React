import { Fragment, useCallback, useContext, useEffect, useState } from "react";
import "./CheckoutAddress.css";
import CheckoutTabNav from "../CheckoutTabNav/CheckoutTabNav";
import AddressForm from "../../AddressForm/AddressForm";
import AddressList from "../../AddressList/AddressList";
import LoadingSpinner from "../../utilities/LoadingSpinner/LoadingSpinner";
import { http } from "../../../services/httpService";
import { endpoint } from "../../../lib/endpoints";
import CheckoutContext from "../../../store/checkout-context";
import CartContext from "../../../store/cart-context";
import Alert from "../../utilities/Alert/Alert";
import useGoTop from "../../../hooks/use-go-top";
import AddressContext from "../../../store/address-context";

const CheckoutAddress = ({ prev, next, userId, addressFormDirtyCheck }) => {
  const { discountedAmount } = useContext(CartContext);
  const { storeAddresses, address } = useContext(AddressContext);
  const { onDeliveryChangeChange, addressSelectHandler: storeAddress } =
    useContext(CheckoutContext);
  const [isGetting, setIsGetting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [alert, setAlert] = useState(undefined);
  const [goTop] = useGoTop();
  const checkoutCtx = useContext(CheckoutContext);

  useEffect(() => {
    const cost =
      +discountedAmount > address.MaxAmount
        ? address.MinChargeAmount
        : address.ChargeAmount;
    onDeliveryChangeChange(cost);
    storeAddress(address.Id, address.DistrictId, address.Type, address);
  }, [address, discountedAmount, onDeliveryChangeChange, storeAddress]);

  const getAddresses = useCallback(
    (id) => {
      http.post({
        url: endpoint.getAddresses,
        payload: {
          PageNumber: 1,
          PageSize: 3,
          filter: [
            {
              field: "CustomerId",
              value: id,
              Operation: 0,
            },
          ],
        },
        before: () => {
          setIsGetting(true);
        },
        successed: (data) => {
          storeAddresses(data);
        },
        failed: (data, message) => {
          setAlert({ type: "warn", text: message });
        },
        always: () => {
          setIsGetting(false);
        },
        map: (data) => {
          return data.Data.Data;
        },
      });
    },
    [storeAddresses]
  );

  useEffect(() => {
    if (!userId) {
      setAlert({ type: "caution", text: "Please login!" });
      return false;
    }

    getAddresses(userId);
  }, [getAddresses, userId]);

  const saveAddress = useCallback(
    (ad) => {
      http.post({
        url: endpoint.saveAddress,
        payload: ad,
        before: () => {
          goTop({});
          setIsSaving(true);
        },
        successed: (data) => {
          getAddresses(userId);
          addressFormDirtyCheck(false);
        },
        failed: (data, message) => {
          setAlert({ type: "warn", text: message });
        },
        always: () => {
          setIsSaving(false);
        },
      });
    },
    [getAddresses, goTop, addressFormDirtyCheck, userId]
  );

  const alertCloseHandler = () => {
    setAlert(undefined);
  };

  const nextHandler = () => {
    if(!checkoutCtx.addressIsValid){
      setAlert({ type: "caution", text: 'Please, enter all field and select address' });
      return false;
    }

    next();
  }

  return (
    <Fragment>
      {(isGetting || isSaving) && (
        <div className="center" style={{ minHeight: "40vh" }}>
          <LoadingSpinner />
        </div>
      )}
      {!isGetting && !isSaving && (
        <div className="profile-address">
          <AddressForm
            onSubmit={saveAddress}
            addressFormDirtyCheck={addressFormDirtyCheck}
          />
          <AddressList />
        </div>
      )}
      <CheckoutTabNav
        firstBtnText="Back to Summary"
        secondBtnText="Proceed to Checkout"
        onFirstBtnClick={prev}
        onSecondBtnClick={nextHandler}
      />
      {alert && (
        <Alert
          type={alert.type}
          text={alert.text}
          onClose={alertCloseHandler}
        />
      )}
    </Fragment>
  );
};

export default CheckoutAddress;
