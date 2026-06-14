import { Fragment, useCallback, useContext, useEffect, useState } from "react";
import Path from "../components/Path/Path";
import Page from "../Page/Page";
import "../components/Notifications/Notifications.css";
import RelatedProduct from "../components/Product/RelatedProducts/RelatedProducts";
import Paginator from "../components/Paginators/Paginators";
import Notification from "../components/Notifications/Notificaton/Notification";
import { endpoint } from "../lib/endpoints";
import { http } from "../services/httpService";
import Alert from "../components/utilities/Alert/Alert";
import LoadingSpinner from "../components/utilities/LoadingSpinner/LoadingSpinner";
import { paramsUrlGenerator } from "../helpers/utilies";
import AppContext from "../store/app-context";

const PATH = {
  title: "Notifications",
  address: "Home > Notications",
};

const Notifications = () => {
  const { userInfo } = useContext(AppContext);
  const [notices, setNotices] = useState({
    items: [],
    totalCount: 0,
    count: 0,
  });
  const [queryString, setQuerString] = useState({
    isDescending: false,
    pageNumber: 1,
    pageSize: 5,
  });
  const [isGetting, setIsGetting] = useState(false);
  const [alert, setAlert] = useState(undefined);

  const { destroyCount } = userInfo;
  const markNoticeAsSeen = useCallback(() => {
    http.get({
      url: endpoint.markNotificationAsSeen + window.ActivityId,
    });
  }, []);

  useEffect(()=>{
    destroyCount();
  }, [destroyCount]);

  const getNotices = useCallback(
    (queryString) => {
      http.get({
        url: endpoint.getNotifications + queryString,
        before: () => {
          setIsGetting(true);
        },
        successed: (data) => {
          setNotices({
            items: data.Data,
            count: data.Data?.length,
            totalCount: data.Total,
          });
          markNoticeAsSeen();
        },
        failed: (data, message) => {
          setAlert({ type: "warn", text: message });
        },
        always: () => {
          setIsGetting(false);
        },
      });
    },
    [markNoticeAsSeen]
  );

  useEffect(() => {
    const query = paramsUrlGenerator(queryString);
    getNotices(query);
  }, [queryString, getNotices]);

  const pageChangeHandler = (page) => {
    setQuerString((prevState) => ({ ...prevState, pageNumber: page }));
  };

  const alertCloseHandler = () => {
    setAlert(undefined);
  };

  useEffect(()=>{ 
    destroyCount();
  }, [destroyCount]);

  return (
    <Fragment>
      <Page>
        <Path path={PATH}></Path>
        <section className="pt-20 pb-48">
          <div className="container notification__grid">
            <div className="notifications">
              <div className="notifaction-inner-read-more">
                {notices.count === 0 && (
                  <h4 className="t-bold">No Notification Available</h4>
                )}
                {notices.count > 0 &&
                  notices.items.map((notice) => (
                    <Notification notification={notice} />
                  ))}
                {isGetting && (
                  <div className="py-16 flex justify-center">
                    <LoadingSpinner />
                  </div>
                )}
              </div>
              <Paginator
                items={notices.totalCount}
                pageItems={queryString.pageSize}
                onPageChange={pageChangeHandler}
              />
            </div>
            <div className="notifaction-inner-right">
              <RelatedProduct />
            </div>
          </div>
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

export default Notifications;
