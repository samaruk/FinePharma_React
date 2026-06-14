import { Fragment, useCallback, useEffect, useState } from "react";
import { endpoint } from "../../../lib/endpoints";
import { http } from "../../../services/httpService";
import Preview from "../../Preview/Preview";
import BlockLoader from "../../Suspenses/BlockLoader";
import Alert from "../../utilities/Alert/Alert";
import Grid from "../../utilities/Grid/Grid";

const RequestOrderPopUp = ({ id, onClose }) => {
  const [gettingPres, setGettingPres] = useState(false);
  const [gettingItems, setGettingItems] = useState(false);
  const [items, setItems] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [alert, setAlert] = useState(undefined);

  const getPrescriptions = useCallback((id) => {
    http.get({
      url: endpoint.getRequestOrderPrescription + id,
      before: () => {
        setGettingPres(true);
      },
      successed: (data) => {
        setPrescriptions(data);
      },
      failed: (data, message) => {
        setAlert({ type: "warn", text: message });
      },
      always: () => {
        setGettingPres(false);
      },
      map: ({ Data: data }) => {
        return data.map((item) => ({ id: item.Id, image: item.IconPath }));
      },
    });
  }, []);

  const getOrderProducts = useCallback((id) => {
    http.get({
      url: endpoint.getRequestOrderItems + id,
      before: () => {
        setGettingItems(true);
      },
      successed: (data) => {
        setItems(data);
      },
      failed: (data, message) => {
        setAlert({ type: "warn", text: message });
      },
      always: () => {
        setGettingItems(false);
      },
    });
  }, []);

  useEffect(() => {
    getPrescriptions(id);
    getOrderProducts(id);
  }, [id, getPrescriptions, getOrderProducts]);

  const prescriptionRemoveHandler = (id) => {
    setPrescriptions((prevState) => prevState.filter((p) => p.id !== id));
  };

  const alertCloseHandler = () => {
    setAlert(undefined);
  };

  return (
    <Fragment>
      <div>
        <div className={"mb-12"}>
          {!gettingPres && prescriptions.length > 0 && (
            <h4 className="mb-8">{prescriptions.length} image found!</h4>
          )}
          {!gettingPres && prescriptions.length === 0 && (
            <h4>No image found!</h4>
          )}
          {gettingPres && <h4>Getting images...</h4>}
          {prescriptions.length > 0 && (
            <Preview
              files={prescriptions}
              keyPath={"id"}
              filePath={"image"}
              onRemove={prescriptionRemoveHandler}
              url={endpoint.removeRequestPrescription}
              emptySlot={false}
              urlBuilder={(url) => {
                return window.BaseUrl + url;
              }}
            />
          )}
        </div>
        {!gettingItems && items.length > 0 && (
          <h4 className="mb-8">{items.length} items found!</h4>
        )}
        {!gettingItems && items.length === 0 && <h4>No item found!</h4>}
        {gettingItems && <h4>Getting items...</h4>}
        {!gettingItems && items.length > 0 && (
          <Grid items={items} className={"request-items"} />
        )}
        {(gettingPres || gettingItems) && <BlockLoader></BlockLoader>}
        <div className="flex justify-end mt-16">
          <button className="primary brick fill" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
      {alert && (
        <Alert
          type={alert.type}
          text={alert.text}
          onClose={alertCloseHandler}
          fallback={alert.fallback}
        />
      )}
    </Fragment>
  );
};

export default RequestOrderPopUp;
