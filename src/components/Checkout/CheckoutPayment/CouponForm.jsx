import { useContext, useState } from "react";
import { endpoint } from "../../../lib/endpoints";
import CartContext from "../../../store/cart-context";
import CheckoutContext from "../../../store/checkout-context";
import { http } from "../../../services/httpService";

const CouponForm = () => {
  const [coupon, setCoupon] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const { amount, discountedAmount } = useContext(CartContext);
  const checkoutCtx = useContext(CheckoutContext);

  const postCoupon = (code) => {
    http.post({
      url: endpoint.postCouponCode,
      payload: {
        CouponCode: code,
        OrderAmount: amount,
        OrderDiscount: amount - discountedAmount,
        ActivityId: window.ActivityId,
      },
      before: () => {},
      successed: (data) => {
        setMessage(
          `You will receive ${data.discount.toFixed(2)} Tk discount in this order`
        );
        checkoutCtx.storeCoupon({
          id: data.id,
          discountAmount: data.discount,
          discountType: "unit",
          code: code
        });
      },
      failed: (data, error) => {
        setError(error);
      },
      always: () => {},
      map: (data) => {
        return {
          id: data.Id,
          discount: data.Data,
        };
      },
    });
  };

  const changeHandler = ({ target }) => {
    setCoupon(target.value);
  };

  const submitHandler = () => {
    if (coupon.length === 0) {
      setError("Enter coupon code first");
      return;
    }

    postCoupon(coupon);
  };

  const focusHandler = () => {
    setError("");
  };

  return (
    <div>
      <h4 className="t-uppercase t-14 mb-4">USE coupon</h4>
      <div className={"flex justify-start align-end g-12"}>
        <div>
          <input
            type="text"
            name="coupon"
            id="coupon"
            className="brick mr-16"
            onChange={changeHandler}
            onFocus={focusHandler}
            value={coupon}
          />
          <div className="h-12">
            {error && <p className="t-bold t-secondary t-12">{error}</p>}
            {message && <p className="t-bold t-primary t-12">{message}</p>}
          </div>
        </div>
        <button
          className="brick primary fill round-corner mb-12"
          onClick={submitHandler}
        >
          Apply
        </button>
      </div>
    </div>
  );
};

export default CouponForm;
