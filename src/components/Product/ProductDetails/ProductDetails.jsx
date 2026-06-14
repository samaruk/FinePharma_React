import { useState, useEffect, useContext } from "react";
import { calcCouponPercent } from "../../../helpers/utilies";
import cart from "../../../icons/cart-filled.svg";
import stockOut from "../../../icons/stock-out.svg";
import Usage from "../../InfoBlock/Usage";
import Card from "../../utilities/Card/Card";
import CartContext from "../../../store/cart-context";

const ProductDetails = ({
  name,
  strength,
  company,
  genericName,
  usage,
  reviewCount,
  price,
  discount,
  isPresciptionRequired,
  onAddToCart,
  id,
  isOutOfStock
}) => {
  const cartCtx = useContext(CartContext);
  const [quantity, setQuantity] = useState();

  const {getCartProduct} = cartCtx;
  useEffect(() => {
    setQuantity(getCartProduct(id)?.quantity || 1);
  }, [id, getCartProduct]);

  const validateQuantity = ({ target }) => {
    if (target.value < 1) {
      setQuantity(1);
    }
  };

  const quantityIncrement = () => {
    setQuantity((prevState) => ++prevState);

    if (cartCtx.isExist(id)) {
      const product  = cartCtx.getCartProduct(id);

      cartCtx.updateProductQuantity({
        ...product,
        quantity: product.quantity + 1,
      });
    }
  };

  const quantityDecrenent = () => {
    if (quantity === 1) return false;
    setQuantity((prevState) => --prevState);

    if (cartCtx.isExist(id)) {
      const product  = cartCtx.getCartProduct(id);

      cartCtx.updateProductQuantity({
        ...product,
        quantity: product.quantity - 1,
      });
    }
  };

  const quantityChangeHandler = ({ target }) => {
    
    if(cartCtx.isExist(id)){
      const product  = cartCtx.getCartProduct(id);
      
      cartCtx.updateProductQuantity({
        ...product,
        quantity: target.value,
      });
    }

    setQuantity(target.value);
  };

  const addToCard = () => {
    onAddToCart(quantity);
  };


  // useEffect(()=>{
  //   setQuantity();
  // }, []);

  return (
    <Card className="details p-16 b-1-primary round-corner">
      <h1 className="t-20 t-primary t-uppercase mb-8">{name} {strength}</h1>
      <h5 className="t-14 mb-8 t-gray">{genericName}</h5>
      <p className="t-14 mb-8 t-gray">{company}</p>
      {isPresciptionRequired && (
        <p className="t-14 mb-8 t-secondary">Prescription Required</p>
      )}

      <Usage info={usage} className="mb-20 mt-20" />

      <div className="fx-hor-start-ver-center gc-16 mb-20">
        {discount === 0 && <div className="t-20 t-bold">Price: {price}Tk</div>}
        {discount !== 0 && (
          <>
            <div className="t-20 t-bold">Price: {price - discount}Tk</div>
            <div className="original t-12 t-line-thro t-danger">{price}Tk</div>
            <span className="brick chips primary medium">
              {calcCouponPercent(discount, price).toFixed(2)}%
            </span>
          </>
        )}
      </div>
      <div className="actions fx-column g-16 mb-16">
        <div className="fx-hor-start-ver-center g-8 mb-16">
          <div className="fx justify-center gc-4">
            <button
              className="brick outline primary small"
              onClick={quantityDecrenent}
            >
              &#10134;
            </button>
            <input
              type="number"
              value={quantity}
              className="t-center w-80"
              onChange={quantityChangeHandler}
              onBlur={validateQuantity}
            />
            <button
              className="brick outline primary small"
              onClick={quantityIncrement}
            >
              &#10133;
            </button>
          </div>
        </div>
        <div className="fx-hor-start-ver-center g-8">
        {isOutOfStock && <button
            className={`fill flex align-center g-16 b-primary-2 px-16 py-8 t-bold t-20 round-corner out-of-stock`}
          >
            <img
              src={stockOut}
              alt=""
              className="w-max"
              width={"25px"}
              height={"25px"}
            />
           Stock Out
          </button>}
          {!isOutOfStock && <button
            className={`fill flex align-center g-16 b-primary-2 px-16 py-8 t-bold t-20 round-corner   ${
              cartCtx.isExist(id)
                ? "bg-primary-light t-primary bg-gray"
                : "t-white bg-primary bg-hover-primary-dark pointer"
            }`}
            onClick={addToCard}
            disabled={cartCtx.isExist(id)}
          >
            <img
              src={cart}
              alt=""
              className="w-max"
              width={"25px"}
              height={"25px"}
            />
            {!cartCtx.isExist(id) ? "Add to Cart" : "Added to the Cart"}
          </button>}
        </div>
      </div>
    </Card>
  );
};

export default ProductDetails;
