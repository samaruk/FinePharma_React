import InputControl from "../../utilities/InputControl/InputControl";
import Card from "../../utilities/Card/Card";
import "./PrescriptionForm.css";
import { Fragment, useState, useCallback, useRef } from "react";
import Preview from "../../Preview/Preview";
import LoadingSpinner from "../../utilities/LoadingSpinner/LoadingSpinner";
import { http } from "../../../services/httpService";
import { endpoint } from "../../../lib/endpoints";
import Alert from "../../utilities/Alert/Alert";
import { imgUrl } from "../../../services/ImgService";

const PrescriptionForm = ({ onSubmit, prescriptions, onPresRemove }) => {
  const [files, setFiles] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [remarks, setRemarks] = useState("");
  const [isImageInvalid, setIsImageInvalid] = useState("");
  const [alert, setAlert] = useState(undefined);
  const [isSending, setIsSending] = useState(false);
  const fileRef = useRef();

  const filesChangeHandler = ({ target }) => {
    const file = target.files[0];

    if (!file) return;

    const allowedExtensions = ["jpg", "jpeg", "png", "pdf", "doc", "docx"];

    const subs = file.name.toLowerCase().split(".");
    if (!allowedExtensions.includes(subs[subs.length - 1])) {
      setIsImageInvalid(true);
      target.value = "";
      return false;
    }

    postPrescription(file, remarks);
    target.value = "";
  };

  const remarksChangeHandler = ({ target }) => {
    setRemarks(target.value);
  };

  const order = useCallback((files, prescriptions, remarks, onSubmit) => {

    if(files.length === 0 && prescriptions.length === 0){
      setAlert({type: "caution", text: "Please select or upload prescription, then place order."});
      return false;
    }

    http.post({
      url: endpoint.postRequsetOrder,
      payload: {
        TotalItem: 0,
        TotalQuantity: 0,
        Items: [],
        ImgId: [
          ...files.map((file) => file.id),
          ...prescriptions.map((file) => file.id),
        ],
        ActivityId: window.ActivityId,
        Remarks: remarks,
      },
      before: () => {
        setIsSending(true);
      },
      successed: (data) => {
        setRemarks("");
        setFiles([]);
        onSubmit();
      },
      failed: () => {},
      always: () => {
        setIsSending(false);
      },
    });
  }, []);

  const submitHandler = () => {
    order(files, prescriptions, remarks, onSubmit);
  };

  const removeImgHandler = (id) => {
    setFiles((prevState) => prevState.filter((file) => file.id !== id));
  };

  const postPrescription = useCallback((file, remarks) => {
    http.file({
      url: endpoint.postPrescription,
      payload: {
        Img: file,
        From: "Upload Prescription",
        Description: remarks,
        activityId: window.ActivityId,
      },
      before: () => {
        setIsUploading(true);
      },
      successed: (data) => {
        setFiles((prevState) => [...prevState, { image: file, id: data.Id }]);
        setRemarks("");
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

  const loader = (
    <div className="center absolute w-full h-full left-top bg-white-o-6">
      <LoadingSpinner />
    </div>
  );

  return (
    <Fragment>
      <Card className="prescription-form mb-16 mt-8 relative">
        {files.length > 0 && <h4 className="mb-4">New</h4>}
        <Preview
          files={files}
          onRemove={removeImgHandler}
          filePath={"image"}
          keyPath={"id"}
          fileInput={fileRef}
        />

        {prescriptions.length > 0 && (
          <Fragment>
            <br />
            <h4 className="mb-4">Existing</h4>
          </Fragment>
        )}
        <Preview
          files={prescriptions}
          onRemove={onPresRemove}
          softRemove={true}
          filePath={"image"}
          keyPath={"id"}
          emptySlot={false}
          urlBuilder={(url) => {
            return imgUrl(url);
          }}
        />
        <div className="grid mt-8">
          <div className="form__control">
            <InputControl
              name={"presription-upload"}
              label={"Select Prescription"}
              type="file"
              onChange={filesChangeHandler}
              error={isImageInvalid && "Only JPG JPEG PNG DOC DOCX PDF format acceptable"}
              ref={fileRef}
            />
          </div>
          <div className="form__control wide">
            <InputControl
              name={"presription-title"}
              label={"Note"}
              value={remarks}
              onChange={remarksChangeHandler}
            />
          </div>
          <div className="flex justify-end align-end">
            <button
              className="primary brick fill rounded-corner mb-12"
              onClick={submitHandler}
            >
              {files.length > 0 ? "Save and Order" : "Order"}
            </button>
          </div>
        </div>
        {(isUploading || isSending) && loader}
      </Card>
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

export default PrescriptionForm;
