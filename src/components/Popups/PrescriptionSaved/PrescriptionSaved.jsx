import { Fragment, useContext } from "react";
import AuthContext from "../../../store/auth-context";

const PrescriptionSaved = ({ onOk, onViewOrder, text }) => {
  const authCtx = useContext(AuthContext);

  return (
    <Fragment>
      <h2 className="t-bold mb-16 t-center">
        {text || 'Order placed with your prescription'}
      </h2>
      <p className="t-center t-primary mb-16">
        Our agent will call your number '{authCtx.user.phone}' to confirm
      </p>
      <div className="flex justify-end g-8">
        {/* <button
          className="brick primary fill round-corner"
          onClick={onViewOrder}
        >
          View Order
        </button> */}
        <button className="brick primary fill round-corner" onClick={onOk}>
          Ok
        </button>
      </div>
    </Fragment>
  );
};

export default PrescriptionSaved;
