import InputControl from "../../../utilities/InputControl/InputControl";

import './AddedProductSummaryForm.css';

const AddedProductSummaryForm = ({amount, itemCount, quantity, netAmount}) => {
  return (
    <div className="product-summary">
      <div className="grid">
        <div className="form__control">
          <InputControl
            name={"items"}
            label={"Totla Items"}
            error={undefined}
            disabled
            readOnly
            value={itemCount}
          />
        </div>
        <div className="form__control">
          <InputControl
            name={"quantities"}
            label={"Total Qunatity"}
            error={undefined}
            disabled
            readOnly
            value={quantity}
          />
        </div>
        <div className="form__control">
          <InputControl
            name={"total-price"}
            label={"Total Price"}
            error={undefined}
            disabled
            readOnly
            value={amount}
          />
        </div>
        <div className="form__control">
          <InputControl
            name={"payable-price"}
            label={"Payable Price"}
            error={undefined}
            disabled
            readOnly
            value={netAmount}
          />
        </div>
      </div>
    </div>
  );
};

export default AddedProductSummaryForm;
