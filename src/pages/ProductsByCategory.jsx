import Path from "../components/Path/Path";
import ProductCard from "../components/ProductCard/ProductCard";
import Page from "../Page/Page";
import { useParams } from "react-router-dom";
import { getProductsByCategory } from "../services/AppService";
import { Fragment, useCallback, useEffect, useState } from "react";
import { endpoint } from "../lib/endpoints";
import { http } from "../services/httpService";
import Alert from "../components/utilities/Alert/Alert";
import BlockLoader from "../components/Suspenses/BlockLoader";
import Paginator from "../components/Paginators/Paginators";

const PATH = {
  title: "WISHLISTED PRODUCTS",
  address: "Home > Categorise > ",
};

const ProductsByCategory = () => {
  const [isGetting, setIsGetting] = useState(false);
  const [alert, setAlert] = useState(undefined);
  const [products, setProducts] = useState({
    items: [],
    totalCount: 0,
    count: 0,
  });
  const [params, setParams] = useState({
    filter: [
      {
        field: "CategoryId",
        value: "",
        Operation: 0,
      }
    ],
    PageNumber: 1,
    PageSize: 21,
  });

  const { id } = useParams();
  const items = getProductsByCategory(id);

  PATH.title = `${items[1]}`;
  PATH.address = `Home > Category > ${items[1]}`;

  const getRequestOrders = useCallback((params) => {
    http.post({
      url: endpoint.getProductsByCategory,
      before: () => {
        setIsGetting(true);
      },
      payload: params,
      successed: (data) => {
        setProducts({
          items: data.Data,
          totalCount: data.Total,
          count: data.Data?.length ?? 0,
        });
      },
      failed: (data, message) => {
        setAlert({ type: "warn", text: message });
      },
      always: () => {
        setIsGetting(false);
      },
    });
  }, []);

  useEffect(() => {
    params.filter[0].value = id;
    getRequestOrders(params);
  }, [params, getRequestOrders]);

  useEffect(() => {
    pageChangeHandler(1);
  }, [id]);

  const pageChangeHandler = (page) => {
    setParams((prevState) => ({ ...prevState, PageNumber: page }));
  }

  const alertCloseHandler = () => {
    setAlert(undefined);
  };

  return (
    <Fragment>
      <Page>
        <Path path={PATH}></Path>
        <section className="products relative">
          {!items && (
            <h1>No Product Available for this Category</h1>
          )}
          {items && (
            <div className="container">
              <div className="category__product-grid mb-16">
                {products.items.map((item) => (
                  <ProductCard
                    item={item}
                  />
                ))}
              </div>
              <Paginator
                items={products.totalCount}
                pageItems={21}
                startPage={1}
                onPageChange={pageChangeHandler}
              />
            </div>
          )}
          {isGetting && <BlockLoader className="bg-white-o-6"></BlockLoader>}
        </section>
      </Page>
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

export default ProductsByCategory;
