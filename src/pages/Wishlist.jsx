import Path from "../components/Path/Path";
import ProductCard from "../components/ProductCard/ProductCard";
import Page from "../Page/Page";
import useHttp from "../hooks/use-http";
import {  getWishlistedProducts } from "../lib/api";
import {  useContext, useEffect, useState } from "react";
import AuthContext from "../store/auth-context";
import LoadingSpinner from "../components/utilities/LoadingSpinner/LoadingSpinner";

const PATH = {
  title: "WISHLISTED PRODUCTS",
  address: "Home > Wishlist",
};

const Wishlist = () => {
  

  const { user } = useContext(AuthContext);
  const { sendRequest, status, error, data } = useHttp(
    getWishlistedProducts,
    true
  );

  const [products, setProducts] = useState(null);

  useEffect(() => {
    user && sendRequest(user?.id);
  }, [sendRequest, user]);

  useEffect(() => {
    setProducts(data);
  }, [data])

  const removeHandler = (id) => {
    setProducts(prevState => (prevState.filter(product =>  product[0] !== id)));
  }


  let content;
  if (products) {
    content = (
      <div className="container">
        <div className="category__product-grid">
          {products.map((item) => (
            <ProductCard
              item={item}
              onRemoveFromWishlist={removeHandler}
              wished
              key={item.Id}
            />
          ))}
        </div>
      </div>
    );
  }

  if (status === "pending") {
    content = (
      <div className="page">
        <LoadingSpinner />
      </div>
    );
  }

  if (error && user.Id) {
    alert(error);
    return false;
  }

  if (data && data.length === 0) {
    content = (
      <div className="t-center not-found">
        <h1 className="t-secondary mb-12">Your Wishlist Is Empty!</h1>
      </div>
    );
  }

  return (
    <Page>
      <Path path={PATH}></Path>
      <section className="products relative">{content}</section>
    </Page>
  );
};

export default Wishlist;
