import { Fragment, useState, useCallback, useRef } from "react";
import { endpoint } from "../../../lib/endpoints";
import { http } from "../../../services/httpService";
import Preview from "../../Preview/Preview";
import Alert from "../../utilities/Alert/Alert";
import InputControl from "../../utilities/InputControl/InputControl";
import LoadingSpinner from "../../utilities/LoadingSpinner/LoadingSpinner";

const PrescriptionFormModal = ({ orderId, orderNo, onSuccess = () => {} }) => {
  const [isUploading, setIsUploading] = useState(false);
  const [alert, setAlert] = useState(undefined);
  const [files, setFiles] = useState([]);
  const [isImageInvalid, setIsImageInvalid] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const fileRef = useRef();

  const filesIsValid = files.length < 6 && files.length > 0;

  let formIsValid = false;
  if (filesIsValid) {
    formIsValid = true;
  }

  const filesChangeHandler = ({ target }) => {
    const file = target.files[0];

    if (!file) return;

    const allowedExtensions = ["jpg", "jpeg", "png"];

    const subs = file.name.toLowerCase().split(".");
    if (!allowedExtensions.includes(subs[subs.length - 1])) {
      target.value = "";
      setIsImageInvalid(true);
      return false;
    }

    uploadPrescription(file);

    target.value = "";
  };

  const filesBlurHandler = () => {};

  const attachPrescriptions = useCallback(
    (prescriptions, orderId, onSuccess) => {
      http.post({
        url: endpoint.attachPrescriptions,
        payload: {
          Prescriptions: prescriptions,
          OrderId: orderId,
          ActivityId: window.ActivityId,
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
              onSuccess();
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
    },
    []
  );

  const submitHandler = () => {
    if (!formIsValid) {
      return;
    }

    const filesId = files.map((f) => f.id);
    attachPrescriptions(filesId, orderId, onSuccess);

    setFiles([]);

    formIsValid = false;
  };

  const removeImgHandler = (id) => {
    setFiles((prevState) => prevState.filter((file) => file.id !== id));
  };

  const uploadPrescription = useCallback((file) => {
    http.file({
      url: endpoint.postPrescription,
      payload: {
        Img: file,
        From: "Upload Prescription",
        Description: "",
        activityId: window.ActivityId,
      },
      before: () => {
        setIsUploading(true);
      },
      successed: (data) => {
        setFiles((prevState) => [...prevState, { image: file, id: data.Id }]);
      },
      failed: (data, message) => {
        setAlert({ type: "warn", text: message });
      },
      always: () => {
        setIsUploading(false);
      },
      map: (data) => {
        return data;
      },
    });
  }, []);

  const alertCloseHandler = () => {
    setAlert(undefined);
  };

  const message = [];
  if (isImageInvalid) {
    message.push("Only JPG JPEG PNG format acceptable");
  }

  return (
    <Fragment>
      <div className="relative">
        <Preview files={files} onRemove={removeImgHandler} filePath={"image"} fileInput={fileRef}/>
        <div className="form__control mb-12 mt-8">
          <InputControl
            name={"presription-upload"}
            label={"Upload Prescription"}
            type="file"
            onChange={filesChangeHandler}
            onBlur={filesBlurHandler}
            multiple
            error={isImageInvalid && "Only JPG JPEG PNG format acceptable"}
            ref={fileRef}
          />
        </div>
        <div className="flex justify-between align-end wrap">
          <p className="t-bold">Upload prescription for Order no #{orderNo}</p>
          <button
            className="brick fill primary round-corner"
            onClick={submitHandler}
          >
            Upload
          </button>
        </div>
        {(isUploading || isSaving) && (
          <div className="center absolute w-full h-full left-top bg-white-o-6">
            <LoadingSpinner />
          </div>
        )}
      </div>
      {alert && (
        <Alert
          type={alert.type}
          text={alert.text}
          onClose={alert.closeHandler}
        />
      )}
    </Fragment>
  );
};

export default PrescriptionFormModal;
