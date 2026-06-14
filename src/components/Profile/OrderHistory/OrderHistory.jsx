import OrderHistoryHeader from "../OrderHistoryHeader/OrderHistoryHeader";
import OrderHistoryBody from "../OrderHistoryBody/OrderHistoryBody";
import useHttp from "../../../hooks/use-http";
import { getOrders } from "../../../lib/api";
import { Fragment, useEffect, useState } from "react";
import BlockLoader from "../../Suspenses/BlockLoader";
import Alert from '../../utilities/Alert/Alert';

const OrderHistory = () => {
  const { sendRequest, status, error, data } = useHttp(getOrders);
  const [alert, setAlert] = useState(undefined);

  const alertCloseHandler = () => {
    setAlert(undefined);
  }

  useEffect(() => {
    if (status === "completed" && error) {
      setAlert({ text: error, type: 'warn' });
    }
  }, [status, error]);

  useEffect(()=> {
    sendRequest();
  }, [sendRequest]);

  let content = error || 'No data found';
  if(status === 'pending' && !error){
    content = <BlockLoader/>
  }
  if (status === "completed" && !error) {
   
    content = <OrderHistoryBody orders={data}/>;
  }

  return (
    <Fragment>
      <OrderHistoryHeader />
      <div className='relative'>{content}</div>
      {alert && <Alert text={alert.text} type='warn' onClose={alertCloseHandler}/>}
    </Fragment>
  );
};

export default OrderHistory;
