import { useCallback, useState, useEffect, Fragment } from "react";
import { endpoint } from "../../../lib/endpoints";
import { http } from "../../../services/httpService";
import { imgUrl } from "../../../services/ImgService";
import BlockLoader from "../../Suspenses/BlockLoader";
import Alert from "../../utilities/Alert/Alert";
import PrescriptionBox from "./PrescriptionBox";

const AttachedPrescription = ({ orderId, onSave }) => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [isGetting, setIsGetting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState(false);
  const [alert, setAlert] = useState(undefined);
  const [selected, setSelected] = useState([]);

  const addPrescriptionInOrder = useCallback((orderId, onSave, prescriptions) => {
    http.post({
      url: endpoint.attachPrescriptions,
      payload: {
        Prescriptions: prescriptions,
        OrderId: orderId,
        ActivityId: window.ActivityId
      },
      before: () => {
        setIsSaving(true);
      },
      successed: (data) => {
        setAlert({
          type: "positive",
          text: "Successfully Attached Prescriptions",
          closeHandler: () => {
            alertCloseHandler();
            onSave();
          },
        });
      },
      failed: (data, message) => {
        setAlert({
          type: "warn",
          text: message,
          closeHandler: () => {
            alertCloseHandler();
          },
        });
      },
      always: () => {
        setIsSaving(false);
      },
    });
  }, []);

  const saveHandler = () => {
    addPrescriptionInOrder(orderId, onSave, selected);
  };

  const getPrescriptions = useCallback(() => {
    http.get({
      url: endpoint.getPrescriptions,
      before: () => {
        setError(false);
        setIsGetting(true);
      },
      successed: (data) => {
        setPrescriptions(data);
      },
      failed: (data, message) => {
        setError(message);
      },
      always: () => {
        setIsGetting(false);
      },
    });
  }, []);

  useEffect(() => {
    getPrescriptions();
  }, [getPrescriptions]);

  const prescriptionSelectHandler = (id) => {
    if (selected.includes(id)) {
      setSelected((preState) => preState.filter((pId) => pId !== id));
    } else {
      setSelected((prevState) => prevState.concat([id]));
    }
  };

  useEffect(() => {
    return () => {
      setSelected([]);
    };
  }, []);

  const alertCloseHandler = () => {
    setAlert(undefined);
  };

  return (
    <Fragment>
      <div className="attach-prescription-modal">
        <h4 className="t-center mb-4">
          {selected.length} prescriptions selected
        </h4>
        <div className="relative prescriptions">
          {(isGetting || isSaving) && <BlockLoader></BlockLoader>}
          {!isGetting &&
            !isSaving &&
            prescriptions.map((prescription) => (
              <PrescriptionBox
                onChange={prescriptionSelectHandler}
                id={prescription.Id}
                imgSrc={imgUrl(prescription.IconPath)}
                checked={selected.includes(prescription.Id)}
              />
            ))}
        </div>
        <div className="flex justify-between align-center mt-8">
          {!error && (
            <p className="t-primary t-bold t-16 t-center">
              {prescriptions.length} prescription found!
            </p>
          )}
          {error && (
            <p className="t-sceondary t-bold t-16 t-center mt-4">{error}</p>
          )}
          <button
            className="primary brick fill round-corner"
            onClick={saveHandler}
          >
            Save
          </button>
        </div>
      </div>
      {alert && (
        <Alert
          type={alert.type}
          text={alert.text}
          onClose={alert.closeHandler}
        ></Alert>
      )}
    </Fragment>
  );
};

export default AttachedPrescription;
