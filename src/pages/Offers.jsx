import { Fragment, useEffect, useState } from "react";
import OffersList from "../components/OffersList/OffersList";
import Path from "../components/Path/Path";
import ProductCard from "../components/ProductCard/ProductCard";
import { endpoint } from "../lib/endpoints";
import Page from "../Page/Page";
import { http } from "../services/httpService";
import Alert from "../components/utilities/Alert/Alert";

const PATH = {
  title: "OFFERS",
  address: "Home > Offers",
};

const WISHLISTED_PRODUCTS = [];
let items = [];
items[2] = WISHLISTED_PRODUCTS;

const Offers = () => {
  const [products, setProducts] = useState([]);
  const [alert, setAlert] = useState("");

  const getSpecialProducts = () => {
    http.post({
      url: endpoint.getSpecialProducts,
      payload: {
        id: "Featured",
      },
      before: () => {
      },
      successed: (data) => {
        setProducts(data.Data);
      },
      failed: (data, message) => {
        setAlert({ type: "warn", text: message });
      },
      always: () => {
      },
    });
  };

  useEffect(() => {
    getSpecialProducts();
  }, []);

  return (
    <Fragment>
      <Page>
        <Path path={PATH}></Path>
        <OffersList />
        <section className="products">
          <div className="container">
            {products.length > 0 && (
              <h2 className="offer__title t-bold t-center t-primary t-uppercase t-22 mt-16 mb-20 relative">
                Special Products
              </h2>
            )}
            <div className="category__product-grid">
              {products.map((item) => (
                <ProductCard item={item} key={item.Id}/>
              ))}
            </div>
          </div>
        </section>
      </Page>
      {alert && <Alert type={alert.type} text={alert.text} />}
    </Fragment>
  );
};

export default Offers;
