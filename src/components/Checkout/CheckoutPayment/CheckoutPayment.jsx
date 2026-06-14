import { useContext, useEffect, useState } from "react";
import CheckoutTabNav from "../CheckoutTabNav/CheckoutTabNav";
import CheckoutTermsAndConditions from "../CheckoutTermsAndCondtions/CheckoutTermsAndConditions";
import classes from "./CheckoutPayment.module.css";
import CartContext from "../../../store/cart-context";
import CheckoutContext from "../../../store/checkout-context";
import CouponForm from "./CouponForm";
import { calcCouponPercent } from "../../../helpers/utilies";
import Card from "../../utilities/Card/Card";
import Chips from "../../utilities/Chips/Chips";
import AppContext from "../../../store/app-context";
import AddressContext from "../../../store/address-context";

const CheckoutPayment = ({ prev, onOrder, offers }) => {
  const cartCtx = useContext(CartContext);
  const checkoutCtx = useContext(CheckoutContext);
  const appCtx = useContext(AppContext);
  const [cashback, setCashback] = useState(0);
  const { address } = useContext(AddressContext);

  const orderHandler = () => {
    if (checkoutCtx.payOption === "") {
      alert("Please select payment method");
      return;
    }
    onOrder(cashback);
  };

  const onPayMethodChangeHandler = ({ target }) => {
    checkoutCtx.onPayOptionChange(target.value);
  };

  const remarksChangeHandler = ({ target }) => {
    checkoutCtx.onRemarksChange(target.value);
  };

  const { coupon } = checkoutCtx;
  const { discountedAmount } = cartCtx;
  useEffect(() => {
    const payAmount = +discountedAmount - coupon.discountAmount ?? 0;
    console.log(offers);
    const applicableOffer = offers.find(
      (offer) => offer.leastAmount < payAmount
    );

    setCashback(applicableOffer ? applicableOffer.discount : 0);
  }, [offers, discountedAmount, coupon]);

  const { onDeliveryChangeChange } = checkoutCtx;
  useEffect(() => {
    const cost =
      +discountedAmount > address.MaxAmount
        ? address.MinChargeAmount
        : address.ChargeAmount;
    onDeliveryChangeChange(cost);
  }, [onDeliveryChangeChange, address, discountedAmount]);

  const amountToBePaid =
    +cartCtx.discountedAmount +
      parseInt(checkoutCtx.deliveryCharge) -
      checkoutCtx.coupon.discountAmount ?? 0;

  const fineCash = amountToBePaid < appCtx.userInfo.fineCash ?
                    amountToBePaid : appCtx.userInfo.fineCash;

  return (
    <div>
      <h4 className="t-uppercase t-14 mb-4">Payment Option</h4>
      <div className="label brick flex justify-start align-center g-16 mb-16">
        <label className="t-14 t-bold pointer flex justify-start align-center gc-4">
          <input
            type="radio"
            name="payment-option"
            id="cash"
            className="t-14 t-bold pointer"
            value={"CashOnDelivery"}
            onChange={onPayMethodChangeHandler}
            checked={checkoutCtx.payOption === "CashOnDelivery"}
          />
          Cash On Delivery
        </label>
        <label className="t-14 t-bold pointer flex justify-start align-center gc-4">
          <input
            type="radio"
            name="payment-option"
            id="online"
            className="t-14 t-bold pointer"
            value={"Online"}
            onChange={onPayMethodChangeHandler}
            checked={checkoutCtx.payOption === "Online"}
            disabled
          />
          Online Payment
        </label>
      </div>
      <div className={`mb-16 ${classes["grid-2"]}`}>
        <CouponForm />
        <div>
          <h4 className="t-uppercase t-14 mb-4">Purchase Note</h4>
          <div className="mb-12">
            <input
              type="text"
              name="coupon"
              id="coupon"
              className="brick mr-16 w-full"
              placeholder="Write purchase note (optional)"
              value={checkoutCtx.remarks}
              onChange={remarksChangeHandler}
            />
          </div>
        </div>
      </div>
      <Card className="mb-24">
        <h3 className="t-uppercase t-14">
          Shipping Address{" "}
          <Chips type="caution">{checkoutCtx.address.type}</Chips>
        </h3>
        <div className="flex justify-between align-center">
          <p className="t-14">
            {checkoutCtx.address.id
              ? `${checkoutCtx.address.fullAddress.Name || "Name is not set"} - 
            ${
              checkoutCtx.address.fullAddress.Mobile || "Phone number not set"
            } - 
            ${checkoutCtx.address.fullAddress.Email || "Email not set"} - 
            ${
              checkoutCtx.address.fullAddress.Remarks || "No extra info added"
            }, 
            ${
              checkoutCtx.address.fullAddress.Upazila || "Area name not found"
            }, 
            ${
              checkoutCtx.address.fullAddress.District || "City name not found"
            },  
            ${
              checkoutCtx.address.fullAddress.Province ||
              "Region name not found"
            }`
              : "Save a address and select"}
          </p>
          <button
            className="primary brick rounded corner fill small"
            onClick={prev}
          >
            Change
          </button>
        </div>
      </Card>
      <div className="payment-table mb-24">
        <h3 className="t-uppercase t-14 mb-4">Payment Summary</h3>
        <table>
          <tr>
            <td className="p-8">Amount</td>
            <td className="p-8 t-bold t-right">
              {cartCtx.discountedAmount.toMoney()} Tk
            </td>
          </tr>
          
          {checkoutCtx.coupon.id && (
            <tr>
              <td className="p-8">
                Coupon Discount #{checkoutCtx.coupon.code} (
                {calcCouponPercent(
                  checkoutCtx.coupon.discountAmount,
                  cartCtx.amount
                ).toFixed(2)}
                %)
              </td>
              <td className="p-8 t-bold t-right">
                {checkoutCtx.coupon.discountAmount.toFixed(2)} Tk
              </td>
            </tr>
          )}
          {cartCtx.amount - cartCtx.discountedAmount > 0 && (
            <tr>
              <td className="p-8">Product Discount</td>
              <td className="p-8 t-bold t-right">
                {(cartCtx.amount - cartCtx.discountedAmount).toFixed(2)} Tk
              </td>
            </tr>
          )}
          {/* {cashback !== 0 && (
            <tr>
              <td className="p-8">Cash Back</td>
              <td className="p-8 t-bold t-right">
                {cashback} Tk
              </td>
            </tr>
          )} */}
          <tr>
            <td className="p-8">Delivery Change</td>
            <td className="p-8 t-bold t-right">
              {checkoutCtx.deliveryCharge} Tk
            </td>
          </tr>
          <tr>
            <td className="p-8">Grand Total</td>
            <td className="p-8 t-bold t-right">
              {amountToBePaid.toFixed(2)} Tk
            </td>
          </tr>
          <tr>
            <td className="p-8">Cash From Fine Walet</td>
            <td className="p-8 t-bold t-right">
              -{fineCash.toFixed(2)} Tk
            </td>
          </tr>
          <tr>
            <td className="p-8">Amount to be paid</td>
            <td className="p-8 t-bold t-right">
              {(amountToBePaid - fineCash).toMoney()} Tk
            </td>
          </tr>
        </table>
        <CheckoutTermsAndConditions />
      </div>
      <CheckoutTabNav
        firstBtnText="Back to Address"
        secondBtnText="Order Now"
        onFirstBtnClick={prev}
        onSecondBtnClick={orderHandler}
      />
    </div>
  );
};

export default CheckoutPayment;
