import React from "react";
import { Link } from "react-router-dom";
import { Service } from "../../utilities/Service";

export const ProductSlider = (props) => {
  const Array = [];
  function addToCart(e, data) {
    e.preventDefault();
    var find = Array.filter(function (e) {
      return e.Id === data.Id;
    });

    if (find.length > 0) {
      alert("Product already in cart.");
    } else Array.push(data);
  }

  return (
    <div class="product-row__item__item__slider">
      <div class="product-row__item__slider__items">
        {props.data.map((data) => {
          return (
            <Link
              class="product-row__item__slider__item kill-anchore block"
              to={`/product/details/${data.Id}`}
            >
              <div class="product-card">
                <div class="product-card__img">
                  <img src={Service.GetImg(data, "Small")} alt="" />
                </div>
                <div class="product-card__text">
                  <div class="product-card__text--type">{data.Nm}</div>
                  <div
                    class="product-card__text--name"
                    title="Dettol Instant Hand Sanitizer Original"
                  >
                    {data.GN}
                  </div>
                  <div class="product-card__price">
                    <div class="product-card__price--current">
                      {data.MRP}Tk
                    </div>
                    <div class="product-card__price--original"></div>
                  </div>
                  <div class="product-card__actions">
                    <button
                      data-title="Add to wishlist"
                      class="product-card__actions--add-to-wishlist"
                    >
                      <img
                        src="/Content/assets/icons/heart-outline.svg"
                        alt=""
                      />
                    </button>

                    <button
                      onClick={(e) => addToCart(e, data)}
                      class="product-card__actions--add-to-cart"
                    >
                      <img src="/Content/assets/icons/cart-filled.svg" alt="" />
                      Add to Cart
                    </button>
                  </div>
                </div>

                <div class="product-card__tag"></div>
              </div>
            </Link>
          );
        })}
      </div>
      <div class="product-row__item__slider__buttons">
        <button>
          <img src="/Content/assets/icons/previous.svg" alt="" />
        </button>
        <button>
          <img src="/Content/assets/icons/next.svg" alt="" />
        </button>
      </div>
    </div>
  );
};
