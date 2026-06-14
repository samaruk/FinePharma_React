import { Fragment, useState } from "react";
import { humanizeFullDate } from "../../../helpers/utilies";
import Popup from "../../utilities/Popup/Popup";
import RequestOrderPopUp from "./RequestOrderPopUp";

const RequestItem = ({ item, i }) => {
  const [isOpen, setIsOpen] = useState(false);

  const closePopupHandler = () => {
    setIsOpen(false);
  };

  const openPopUp = () => {
    setIsOpen(true);
  };

  return (
    <Fragment>
      <div className="request-order grid py-16 bg-background mb-16 rounded-corner pointer hover-t-white hover-bg-primary" onClick={openPopUp}>
        <div className="center">
          <p>#{i}</p>
        </div>
        <div className="flex column g-8">
          <div className="flex justify-between wrap px-8 g-16">
            <p className="t-bold">Order No. {item.OrderNo}</p>
            <p>
              Status: <span className="t-bold">{item.Status}</span>
            </p>
            <p>{humanizeFullDate(item.CreatedAt)}</p>
          </div>
          <p className="w-full px-8">
            <span className="t-bold">Note: </span>
            {item.Remarks}
          </p>
        </div>
        <div className="center">
          <p className="hover-underline">View</p>
        </div>
      </div>
      {isOpen && (
        <Popup
        className={'request-order-popup'}
          title={"Order Placed Successfully"}
          BodyComponent={() => (
            <RequestOrderPopUp id={item.Id} onClose={closePopupHandler} />
          )}
          onClose={closePopupHandler}
        ></Popup>
      )}
    </Fragment>
  );
};

export default RequestItem;
