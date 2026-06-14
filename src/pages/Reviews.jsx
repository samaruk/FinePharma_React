import { Fragment, useCallback, useEffect, useState } from "react";
import ReviewForm from "../components/Reviews/ReviewForm/ReviewForm";
import ReviewList from "../components/Reviews/ReviewList/ReviewList";
import Page from "../Page/Page";
import { http, } from "../services/httpService";
import Alert from "../components/utilities/Alert/Alert";
import { endpoint } from "../lib/endpoints";
import { paramsUrlGenerator } from "../helpers/utilies";
import Paginator from "../components/Paginators/Paginators";
import useGoTop from "../hooks/use-go-top";

const Reviews = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isGetting, setIsGetting] = useState(false);
  const [alert, setAlert] = useState(false);
  const [goTop] = useGoTop();
  const [reviews, setReviews] = useState({
    items: [],
    count: 0,
    totalCount: 0,
  });
  const [params, setParams] = useState({
    isDescending: false,
    pageNumber: 1,
    pageSize: 10,
  });

  const addReviewHandler = (text, parentId) => {
    http.post({
      url: "ReviewArea/AppReview/Create",
      payload: {
        Content: text,
        ActivityId: window.ActivityId,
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
      },
      failed: (data, message) => {
        setAlert({ type: "warn", text: message });
      },
      always: (data) => {
        setIsLoading(false);
      },
    });
  };

  const loadReviews = useCallback((queryString) => {
    http.get({
      url: endpoint.getAppReviews + queryString,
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
  }, []);

  useEffect(() => {
    const queryString = paramsUrlGenerator(params);
    loadReviews(queryString);
  }, [loadReviews, params]);

  const alertCloseHandler = () => {
    setAlert(false);
  };

  const pageChangeHandler = (page) => {
    setTimeout(() => setParams(prevState => ({...prevState, pageNumber: page})), 500);
    goTop({});
  }

  return (
    <Fragment>
      <Page className="reviews">
        <div className="container">
          <div className="content">
            <ReviewForm onAddReview={addReviewHandler} isLoading={isLoading} />
            <ReviewList reviews={reviews.items} isLoading={isGetting} />
            <Paginator
              items={reviews.totalCount}
              pageItems={params.pageSize}
              startPage={params.pageNumber}
              onPageChange={pageChangeHandler}
            />
          </div>
        </div>
      </Page>
      {alert && (
        <Alert
          type={alert.type}
          text={alert.text}
          onClose={alertCloseHandler}
        ></Alert>
      )}
    </Fragment>
  );
};

export default Reviews;
