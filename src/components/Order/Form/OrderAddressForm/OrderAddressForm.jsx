import { useEffect, useState } from "react";
import InputControl from "../../../utilities/InputControl/InputControl";
import "./OrderAddressForm.css";

const OrderAddressForm = ({
  shippingAddressHandler,
  address: shippingAddress,
}) => {
  const [address, setAddress] = useState(shippingAddress);

  useEffect(() => {
    shippingAddressHandler(address);
  }, [address, shippingAddressHandler]);

  const onNameHandler = ({ target }) => {
    setAddress((prevState) => ({ ...prevState, name: target.value }));
  };

  const onEmailHandler = ({ target }) => {
    setAddress((prevState) => ({ ...prevState, email: target.value }));
  };

  const onPhoneHandler = ({ target }) => {
    setAddress((prevState) => ({ ...prevState, phone: target.value }));
  };

  const onAddressHandler = ({ target }) => {
    setAddress((prevState) => ({ ...prevState, address: target.value }));
  };

  return (
    <div className="order-address-form">
      <div className="grid-address">
        <div>
          <div className="form__control mb-8">
            <InputControl
              name={"name"}
              label={"Name"}
              error={undefined}
              required
              onChange={onNameHandler}
              value={address.name}
            />
          </div>
          <div className="form__control mb-8">
            <InputControl
              type="email"
              name={"email"}
              label={"Email"}
              error={undefined}
              onChange={onEmailHandler}
              value={address.email}
            />
          </div>
          <div className="form__control">
            <InputControl
              name={"phone"}
              label={"Phone Number"}
              error={undefined}
              required
              onChange={onPhoneHandler}
              value={address.phone}
            />
          </div>
        </div>
        <div>
          <div className="form__control h-100p">
            <div className="form__control--text-area h-100p">
              <label htmlFor="address">Address</label>
              <textarea
                name="address"
                id="address"
                onChange={onAddressHandler}
                value={address.address}
              ></textarea>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderAddressForm;
