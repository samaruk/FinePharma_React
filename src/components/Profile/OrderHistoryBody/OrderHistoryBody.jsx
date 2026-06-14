import { Route, Redirect } from "react-router-dom";
import OrderList from "../OrderList/OrderList";
import OrderDetails from "../OrderDetails/OrderDetails";
import { Fragment, useState } from "react";
import Popup from "../../utilities/Popup/Popup";
import PrescriptionFormModal from "../../Popups/PrescriptionFormModal/PrescriptionFormModal";
import { unifyOrders } from "../../../helpers/utilies";

const OrderHistoryBody = ({
  orders,
  all,
  
}) => {
  const [precriptionFormIsShown, setPresriptionFormIsShown] =
    useState(undefined);
    const {pending,
      confirmed,
      processing,
      delivering,
      delivered,
      cancel,
      refunded,} = unifyOrders(orders);

  const uploadPrescriptionHandler = (order) => {
    setPresriptionFormIsShown(order);
  };

  const popupCloseHandler = () => {
    setPresriptionFormIsShown(undefined);
  };

  return (
    <Fragment>
      <Route path="/profile/order" exact>
        <Redirect to="/profile/order/all" />
      </Route>
      <Route path="/profile/order/all" exact>
        <OrderList
          orders={orders}
          onUploadPrecripton={uploadPrescriptionHandler}
        />
      </Route>
      <Route path="/profile/order/pending" exact>
        <OrderList
          orders={pending}
          onUploadPrecripton={uploadPrescriptionHandler}
        />
      </Route>
      <Route path="/profile/order/confirmed" exact>
        <OrderList
          orders={confirmed}
          onUploadPrecripton={uploadPrescriptionHandler}
        />
      </Route>
      <Route path="/profile/order/processing" exact>
        <OrderList
          orders={processing}
          onUploadPrecripton={uploadPrescriptionHandler}
        />
      </Route>
      <Route path="/profile/order/delivering" exact>
        <OrderList
          orders={delivering}
          onUploadPrecripton={uploadPrescriptionHandler}
        />
      </Route>
      <Route path="/profile/order/delivered" exact>
        <OrderList
          orders={delivered}
          onUploadPrecripton={uploadPrescriptionHandler}
        />
      </Route>
      <Route path="/profile/order/cancel" exact>
        <OrderList
          orders={cancel}
          onUploadPrecripton={uploadPrescriptionHandler}
        />
      </Route>
      <Route path="/profile/order/refunded" exact>
        <OrderList
          orders={refunded}
          onUploadPrecripton={uploadPrescriptionHandler}
        />
      </Route>
      <Route path="/profile/order/details/:orderId">
        <OrderDetails />
      </Route>
      {precriptionFormIsShown && (
        <Popup title="Upload Precription" onClose={popupCloseHandler}>
          <PrescriptionFormModal
            orderId={precriptionFormIsShown.id}
            orderNo={precriptionFormIsShown.no}
            onSuccess={popupCloseHandler}
          />
        </Popup>
      )}
    </Fragment>
  );
};

export default OrderHistoryBody;
