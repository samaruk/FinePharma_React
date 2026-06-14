import { Fragment, useCallback, useContext, useEffect, useState } from "react";
import useGoTop from "../../../hooks/use-go-top";
import { endpoint } from "../../../lib/endpoints";
import { http } from "../../../services/httpService";
import AddressContext from "../../../store/address-context";
import AuthContext from "../../../store/auth-context";
import AddressForm from "../../AddressForm/AddressForm";
import AddressList from "../../AddressList/AddressList";
import Alert from "../../utilities/Alert/Alert";
import LoadingSpinner from "../../utilities/LoadingSpinner/LoadingSpinner";

const Address = () => {
  const { user } = useContext(AuthContext);
  const [isGetting, setIsGetting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [alert, setAlert] = useState(undefined);
  const [goTop] = useGoTop();
  const adCtx = useContext(AddressContext);

  const { storeAddresses } = adCtx;
  const getAddresses = useCallback(
    (id) => {
      http.post({
        url: endpoint.getAddresses,
        payload: {
          PageNumber: 1,
          PageSize: 3,
          filter: [
            {
              field: "CustomerId",
              value: id,
              Operation: 0,
            },
          ],
        },
        before: () => {
          setIsGetting(true);
        },
        successed: (data) => {
          storeAddresses(data);
        },
        failed: (data, message) => {
          setAlert({ type: "warn", text: message });
        },
        always: () => {
          setIsGetting(false);
        },
        map: (data) => {
          return data.Data.Data;
        },
      });
    },
    [storeAddresses]
  );

  useEffect(() => {
    getAddresses(user.id);
  }, [getAddresses, user]);

  const saveAddress = useCallback(
    (ad) => {
      http.post({
        url: endpoint.saveAddress,
        payload: ad,
        before: () => {
          goTop({});
          setIsSaving(true);
        },
        successed: (data) => {
          getAddresses(user.id);
        },
        failed: (data, message) => {
          setAlert({ type: "warn", text: message });
        },
        always: () => {
          setIsSaving(false);
        },
      });
    },
    [getAddresses, goTop, user]
  );

  const alertCloseHandler = () => {
    setAlert(undefined);
  };

  return (
    <Fragment>
      {(isGetting || isSaving) && (
        <div className="center" style={{ minHeight: "40vh" }}>
          <LoadingSpinner />
        </div>
      )}
      {!isGetting && !isSaving && (
        <div className="profile-address">
          <AddressForm onSubmit={saveAddress} />
          <AddressList />
        </div>
      )}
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

export default Address;
