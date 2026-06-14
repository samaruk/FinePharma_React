import { Fragment, useEffect, useState, useCallback } from "react";
import { paramsUrlGenerator } from "../../../helpers/utilies";
import { endpoint } from "../../../lib/endpoints";
import { http } from "../../../services/httpService";
import Paginator from "../../Paginators/Paginators";
import BlockLoader from "../../Suspenses/BlockLoader";
import Alert from "../../utilities/Alert/Alert";
import RequestList from "./RequestList";

const RequestOrders = () => {
  const [isGetting, setIsGetting] = useState(false);
  const [alert, setAlert] = useState(undefined);
  const [requests, setRequests] = useState({
    items: [],
    totalCount: 0,
    count: 0,
  });
  const [params, setParams] = useState({
    isDescending: false,
    pageNumber: 1,
    pageSize: 5,
  });

  const getRequestOrders = useCallback((params) => {
    http.get({
      url: endpoint.getRequestedOrder + params,
      before: () => {
        setIsGetting(true);
      },
      successed: (data) => {
        setRequests({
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
  },[]);

  useEffect(()=>{
    const paramsUrl = paramsUrlGenerator(params);
    getRequestOrders(paramsUrl);
  }, [params, getRequestOrders]);

  const pageChangeHandler = (page) => {
    setParams(prevState => ({...prevState, pageNumber: page}));
  }

  const alertCloseHandler = () => {
    setAlert(undefined);
  };

  return (
    <Fragment>
      <div className="mt-8">
        <RequestList list={requests.items}/>        
        <Paginator
          items={requests.totalCount}
          pageItems={params.pageSize}
          startPage={params.pageNumber}
          onPageChange={pageChangeHandler}
        />
        {isGetting && <BlockLoader></BlockLoader>}
      </div>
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

export default RequestOrders;
