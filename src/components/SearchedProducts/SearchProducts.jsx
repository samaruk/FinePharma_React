import { Fragment, useCallback, useContext, useEffect, useState } from "react";
import { tranformQuery } from "../../helpers/utilies";
import { endpoint } from "../../lib/endpoints";
import Page from "../../Page/Page";
import { http } from "../../services/httpService";
import AppContext from "../../store/app-context";
import Path from "../Path/Path";
import ProductCard from "../ProductCard/ProductCard";
import Alert from "../utilities/Alert/Alert";
import LoadingSpinner from "../utilities/LoadingSpinner/LoadingSpinner";

const SearchProducts = () => {
  const [alert, setAlert] = useState(undefined);
  const [products, setProducts] = useState([]);
  const [isGetting, setIsGetting] = useState(false);
  const { searchQuery: searchCtx } = useContext(AppContext);
  const [inputTimeout, setInputTimeout] = useState(null);
  useEffect(() => () => clearTimeout(inputTimeout), [inputTimeout]);

  const path = {
    title: `Search`,
    address: `Home > Search > ${searchCtx.searchQuery}`,
  };



  const getRequestOrders = useCallback((searchQuery) => {
    if (searchQuery.trim().length === 0) {
      setIsGetting(false);
      return false;
    }

    http.post({
      url: endpoint.getAllSearchedProduct,
      before: () => {
        setIsGetting(true);
      },
      payload: {
        PageNumber: 1,
        PageSize: 50,
        Query: tranformQuery(searchQuery),
      },
      successed: (data) => {
        setProducts(data);
      },
      failed: (data, message) => {
        setAlert({ type: "warn", text: message });
      },
      always: () => {
        setIsGetting(false);
      },
      map: (data) => {
        return data.Data;
      },
    });
  }, []);

  const { searchQuery } = searchCtx;
  const searchHandler = useCallback((searchQuery) => {
    setIsGetting(true);
    if (inputTimeout) clearTimeout(inputTimeout);

    setInputTimeout(
      setTimeout(() => {
        getRequestOrders(searchQuery);
      }, 1000)
    );
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [getRequestOrders]);

  useEffect(() => {
    searchHandler(searchQuery);
  }, [searchHandler, searchQuery]);

  const alertCloseHandler = () => {
    setAlert(undefined);
  };

  return (
    <Fragment>
      <Page>
        <Path path={path}></Path>
        <section className="products relative">
          {products.length === 0 && isGetting && (
            <div className="t-center t-secondary p-20 m-20"></div>
          )}
          {products.length === 0 && !isGetting && (
            <h1 className="t-center t-secondary p-20 m-20">
              No Product Available for this Search
            </h1>
          )}
          {products.length > 0 && (
            <div className="container">
              <div className="category__product-grid mb-8">
                {products.map((item) => (
                  <ProductCard item={item} />
                ))}
              </div>
            </div>
          )}
          {isGetting && (
            <div className="absolute w-full h-full left-top flex justify-center align-start p-16 bg-white-o-6">
              <LoadingSpinner />
            </div>
          )}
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

export default SearchProducts;
