import { useCallback, useEffect, useState } from "react";
import { productImg, imgType } from "../../../services/ImgService";
import { Link } from "react-router-dom";
import { http } from "../../../services/httpService";
import { endpoint } from "../../../lib/endpoints";
import LoadingSpinner from "../../utilities/LoadingSpinner/LoadingSpinner";
import { productTypes } from "../../../services/data-service";
import { calcCouponPercent } from "../../../helpers/utilies";

const RelatedProduct = ({ id }) => {
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState(null);

  let url = endpoint.getSpecialProducts;
  let method = "post";
  if (id) {
    url = endpoint.getRelatedProducts + id;
    method = "get";
  }

  const getSpecialProducts = useCallback((id, url, method) => {
    http[method]({
      url: url,
      payload: {
        id: productTypes.feature,
      },
      before: () => {
        setMessage({ type: "loading" });
      },
      successed: (data = []) => {
        setProducts(data.slice(0, 10));
      },
      failed: (data, message) => {
        setMessage({ type: "error", text: message });
      },
      always: () => {
        setMessage(undefined);
      },
      map: (data) => {
        return id ? data.Data : data.Data.Data;
      },
    });
  }, []);

  useEffect(() => {
    getSpecialProducts(id, url, method);
  }, [id, url, method, getSpecialProducts]);

  return (
    <>
      <h4 className="mb-8 t-center p-8 bg-gray t-uppercase">Related Product</h4>
      <div className="flex justify-center align-center column">
        {message && message.type === "error" && (
          <h4 className="line-height t-14 t-center t-secondary">
            Error While getting products
            <br />
            {message.text}
          </h4>
        )}
        {message && message.type === "loading" && <div className="py-16">
          <LoadingSpinner />
        </div>}
        {products.map((product) => (
          <Link
            to={`/product/details/${product.Id}`}
            className="card kill-anchore g-8 p-8 mb-8 flex bg-gray hover-bg-light w-full relative"
            key={product.Id}
          >
            <div className="img center" style={{ width: "75px" }}>
              <img
                src={productImg(
                  product.ImagePath,
                  product.ImageType,
                  imgType.sm
                )}
                alt=""
                className="w-max"
              />
            </div>
            <div className="flex column justify-between overflow-hidden">
              <div>
                <p className="t-16 t-bold pointer t-hover-primary mb-4">
                  {product.Name}
                </p>
                <p className="t-12 line-height">
                  {product.GenericName}{" "}
                  {`${product.Category ? `(${product.Category})` : ""}`}
                </p>
                <p className="t-12">Strength: {product.Strength}</p>
                <p className="t-12 line-height t-limited">
                  Company: {product.Suplier}
                </p>
              </div>
              <div className="flex justify-between g-8 align-center">
                <p className="t-bold pb-2">
                  Price: {product.UnitSalePrice - product.Discount} Tk
                </p>
                {product.Discount !== 0 && (
                  <p className="pb-2 t-secondary t-12 t-line-thro">
                    {product.UnitSalePrice} Tk
                  </p>
                )}
              </div>
            </div>
            {product.Discount > 0 && (
              <div className="t-14 t-bold t-white absolute bg-primary p-2 right-top mt-8 mr-8">
                {calcCouponPercent(
                  product.Discount,
                  product.UnitSalePrice
                ).toFixed(2)}
                %
              </div>
            )}
          </Link>
        ))}
      </div>
    </>
  );
};

export default RelatedProduct;
