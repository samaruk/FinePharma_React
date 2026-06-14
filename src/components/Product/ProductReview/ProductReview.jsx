import { useCallback, useEffect, useRef, useState } from "react";
import { paramsUrlGenerator } from "../../../helpers/utilies";
import useGoTop from "../../../hooks/use-go-top";
import { endpoint } from "../../../lib/endpoints";
import { post } from "../../../services/httpService";
import Paginator from "../../Paginators/Paginators";
import ReviewForm from "../../Reviews/ReviewForm/ReviewForm";
import ReviewList from "../../Reviews/ReviewList/ReviewList";
import Alert from "../../utilities/Alert/Alert";

const ProductReview = ({ productId }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isGetting, setIsGetting] = useState(false);
  const [alert, setAlert] = useState(false);
  const [goTop] = useGoTop();
  const formRef = useRef();
  const [reviews, setReviews] = useState({
    items: [],
    count: 0,
    totalCount: 0,
  });
  const [params, setParams] = useState({
    isDescending: false,
    pageNumber: 1,
    pageSize: 5,
  });

  const addReviewHandler = (text, parentId, onSuccess) => {
    post({
      url: endpoint.postProductReview,
      payload: {
        ProductId: productId,
        Content: text,
      },
      before: () => {
        setIsLoading(true);
      },
      successed: (data) => {
        setReviews((prevState) => ({
          ...prevState,
          items: [data, ...prevState.items],
          totalCount: prevState.totalCount + 1,
        }));
        onSuccess();
      },
      failed: (data, message) => {
        setAlert({ type: "warn", text: message });
      },
      always: (data) => {
        setIsLoading(false);
      },
    });
  };
  const loadReviews = useCallback(
    (queryString) => {
      post({
        url: endpoint.getProductReviews + queryString,
        payload: {
          filter: [{ field: "ProductId", value: productId, operation: 0 }],
        },
        before: () => {
          setIsGetting(true);
        },
        successed: (data) => {
          setReviews({
            items: data.Data,
            count: data.Data.length,
            totalCount: data.Total,
          });
        },
        failed: (data, message) => {
          setAlert({ type: "warn", text: message });
        },
        always: () => {
          setIsGetting(false);
        },
      });
    },
    [productId]
  );

  useEffect(() => {
    const queryString = paramsUrlGenerator(params);
    loadReviews(queryString);
  }, [loadReviews, params]);

  const alertCloseHandler = () => {
    setAlert(false);
  };

  const pageChangeHandler = (page) => {
    setTimeout(
      () => setParams((prevState) => ({ ...prevState, pageNumber: page })),
      500
    );
    goTop({ element: formRef.current });
  };

  return (
    <div ref={formRef}>
      <ReviewForm onAddReview={addReviewHandler} isLoading={isLoading} />
      <ReviewList reviews={reviews.items} isLoading={isGetting} />
      <Paginator
        items={reviews.totalCount}
        pageItems={params.pageSize}
        startPage={params.pageNumber}
        onPageChange={pageChangeHandler}
      />
      {alert && (
        <Alert
          type={alert.type}
          text={alert.text}
          onClose={alertCloseHandler}
        ></Alert>
      )}
    </div>
  );
};

export default ProductReview;
