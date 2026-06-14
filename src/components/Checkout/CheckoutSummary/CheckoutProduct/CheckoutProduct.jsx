import { Fragment, useContext, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { imgType, productImg } from "../../../../services/ImgService";
import CartContext from "../../../../store/cart-context";
import Alert from "../../../utilities/Alert/Alert";

const CheckoutProduct = ({ product, onProductRemove }) => {
  const cartCtx = useContext(CartContext);
  const [alert, setAlert] = useState(undefined);
  const quantityRef = useRef();

  const removeProductHandler = () => {
    cartCtx.removeProduct(product);
  };

  const quantityIncrement = () => {
    cartCtx.updateProductQuantity({
      ...product,
      quantity: product.quantity + 1,
    });
  };

  const quantityDecrenent = () => {
    if(product.quantity <= 1){
      setAlert({ type: "caution", text: "Qunatity can't be less than 1" });
      cartCtx.updateProductQuantity({
        ...product,
        quantity: 1,
      });
    }

    cartCtx.updateProductQuantity({
      ...product,
      quantity: product.quantity - 1,
    });
  };

  const quantityChangeHandler = ({ target }) => {
    cartCtx.updateProductQuantity({ ...product, quantity: +target.value });
  };

  const quantityBlurHandler = ({ target }) => {
    if (+target.value < 1) {
      setAlert({ type: "caution", text: "Qunatity can't be less than 1" });
    }
  };

  const alertCloseHandler = () => {
    setAlert(undefined);
    cartCtx.updateProductQuantity({ ...product, quantity: 1 });
    quantityRef.current.focus();
  };

  return (
    <Fragment>
      <tr className="checkout-product">
        <td>
          <img
            src={productImg(product.imgName, product.imgTypeCode, imgType.sm)}
            alt=""
            className="w-max"
          />
        </td>
        <td>
          <Link
            className="t-16 t-bold pointer t-hover-primary mb-2 block kill-anchore"
            to={`/product/details/${product.id}`}
          >
            {product.name}
          </Link>
          <p className="t-12 mb-2">
            Generic Name : {product.genericName} {`(${product.category ?? ""})`}
          </p>
          <p className="t-12 mb-2">Strength: {product.strength}</p>
          <p className="t-12">Company: {product.supplier}</p>
          {product.isPrescriptionRequired && (
            <p className="t-12 mt-2 t-secondary t-bold">
              Prescription required
            </p>
          )}
        </td>
        <td>
          <div className="t-right">{product.MRP.toFixed(2)} Tk</div>
        </td>
        <td>
          <div className="flex justify-center align-center column g-8">
            <input
              type="number"
              value={product.quantity}
              className="t-center"
              style={{ width: "5rem", height: "25px" }}
              onChange={quantityChangeHandler}
              onBlur={quantityBlurHandler}
              ref={quantityRef}
            />
            <div className="flex justify-between g-8">
              <button
                className="brick outline primary small"
                onClick={quantityDecrenent}
                disabled={product.quantity <= 1}
              >
                &#10134;
              </button>
              <button
                className="brick outline primary small"
                onClick={quantityIncrement}
              >
                &#10133;
              </button>
            </div>
          </div>
        </td>
        <td>
          <div className="t-right">
            {product.discountedAmount.toMoney()} Tk
          </div>
        </td>
        <td>
          <div className="center">
            <button
              className="brick fill danger t-center small"
              onClick={removeProductHandler}
            >
              &#9932;
            </button>
          </div>
        </td>
      </tr>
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

export default CheckoutProduct;
