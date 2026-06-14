import { useState } from "react";
import { Link } from "react-router-dom";

const Submission = ({ onOrderHandler }) => {
  const [isAgreed, setIsAgreed] = useState(false);

  const placeOrder = () => {
    if (!isAgreed) {
      alert("Check terms and condition");
      return false;
    }

    onOrderHandler();
  };

  return (
    <div>
      <div className="brick label primary t-bold t-black t-16 t-center">
        <label>
          <input
            type="radio"
            className="mr-16"
            onChange={() => setIsAgreed((prevState) => !prevState)}
          />
          I have read and agreed to the{" "}
          <Link to="/terms-and-conditions">Terms and conditions</Link>
        </label>
      </div>
      <div className="flex row justify-end my-16">
        <button
          type="button"
          className="primary brick fill rounded-corner big t-bold"
          onClick={placeOrder}
        >
          Send Request
        </button>
      </div>
    </div>
  );
};

export default Submission;
