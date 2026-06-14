import { Fragment } from "react";
import Card from "../utilities/Card/Card";

const AddressCard = ({ address, title, onClick }) => {
  return (
    <Card className="mb-16 hover-card pointer t-center" onClick={onClick}>
      <h4 className="t-16 t-bold mb-8 t-uppercase">{title}</h4>
      {address?.Id && (
        <Fragment>
          <p className=" mb-8">
            {address.Name} - {address.Mobile} - {address.Email}
          </p>
          <p className="mb-8">
            {address.Province}, {address.District}, {address.Upazila}
          </p>
          <p>{address.Remarks}</p>
        </Fragment>
      )}
      {!address?.Id && <p>No Address saved yet</p>}
    </Card>
  );
};

export default AddressCard;
