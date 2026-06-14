import { useHistory } from "react-router-dom";
import Chips from "../../utilities/Chips/Chips";
import { humanizeFullDateTime } from "../../../helpers/utilies";
import classes from "./OrderCard.module.css";
import TextLimiter from "../../utilities/TextLimiter/TextLimiter";
import { Fragment, useState } from "react";
import Popup from "../../utilities/Popup/Popup";
import AttachedPrescription from "../../Popups/AttachedPrescription/AttachedPrescription";
import { orderStatus } from "../../../services/data-service";

const OrderCard = ({ order, onUploadPrecripton }) => {
  const history = useHistory();
  const [attachedPrescriptionIsShown, setAttachedPrescriptionIsShown] =
    useState(false);

  const uploadPrescriptionHandler = (e) => {
    e.stopPropagation();
    onUploadPrecripton({ id: order.Id, no: order.OrderNo });
  };

  const viewDetailsHandler = (e) => {
    e.preventDefault();
    history.push(`/profile/order/details/${order.Id}`);
  };

  const statusChips = (curStatus) => {
    curStatus = curStatus.toLowerCase();
    let chips;
    switch (curStatus) {
      case orderStatus.pending.toLowerCase():
        chips = <Chips type="hard">Pending</Chips>;
        break;
      case orderStatus.confirmed.toLowerCase():
        chips = <Chips type="caution">Confirmed</Chips>;
        break;
      case orderStatus.processing.toLowerCase():
        chips = <Chips type="info">Processing</Chips>;
        break;
      case orderStatus.delivering.toLowerCase():
        chips = <Chips type="positive">Delivering</Chips>;
        break;
      case orderStatus.delivered.toLowerCase():
        chips = <Chips type="primary">Delivered</Chips>;
        break;
      case orderStatus.cancel.toLowerCase():
        chips = <Chips type="warn">Cancelled</Chips>;
        break;
      case orderStatus.refunded.toLowerCase():
        chips = <Chips type="calm">Refunded</Chips>;
        break;
      default:
        break;
    }
    return chips;
  };

  // ${order.ComtactName && order.ComtactName }
  // ${order.ComtactPhone && order.ComtactPhone }
  // ${order.ComtactEmail && order.ComtactEmail }
  const addressText = `
  ${order.ComtactAddress && order.ComtactAddress}
  ${order.Upazila && order.Upazila}
  ${order.District && order.District}
  ${order.Province && order.Province}`;

  const popupCloseHandler = () => {
    setAttachedPrescriptionIsShown(false);
  };

  const attachedPrescriptionHandler = (e) => {
    e.stopPropagation();
    setAttachedPrescriptionIsShown(true);
  };

  const saveHandler = () => {
    setAttachedPrescriptionIsShown(false);
  };

  return (
    <Fragment>
      <div className={classes["order-card"]} onClick={viewDetailsHandler}>
        <header>
          <h4>Order No #{order.OrderNo}</h4>
          <p>{humanizeFullDateTime(order.CreatedAt)}</p>
        </header>
        <div className={classes.body}>
          <div className={classes.column}>
            <h5>Status</h5>
            <p className="t-bold">{statusChips(order.Status)}</p>
            <h5>Order Items</h5>
            <p className="t-bold t-center">{order.TotalItem}</p>
            <h5>Amount</h5>
            <p className="t-bold t-center">
              {order.PayableAmount.toFixed(2)} Tk
            </p>
          </div>
          <div className={classes.address}>
            <h5 className="mb-8">Shipping Address</h5>
            <p>
              <TextLimiter limits={80}>{addressText}</TextLimiter>
            </p>
          </div>
          <div className={classes.actions}>
            <button
              className={classes.button}
              onClick={uploadPrescriptionHandler}
            >
              Upload prescription
            </button>
            <button
              className={classes.button}
              onClick={attachedPrescriptionHandler}
            >
              Attach Prescription
            </button>
            <button className={classes.button} onClick={viewDetailsHandler}>
              View Details
            </button>
          </div>
        </div>
      </div>
      {attachedPrescriptionIsShown && (
        <Popup title="Attach Precription" onClose={popupCloseHandler}>
          <AttachedPrescription onSave={saveHandler} orderId={order.Id} />
        </Popup>
      )}
    </Fragment>
  );
};

export default OrderCard;
