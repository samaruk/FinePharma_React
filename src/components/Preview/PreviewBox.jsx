import classes from "./Preview.module.css";
import { http } from "../../services/httpService";
import { Fragment, useState, useCallback } from "react";
import Alert from "../utilities/Alert/Alert";
import { endpoint } from "../../lib/endpoints";

const PreviewBox = ({
  file,
  onRemove = () => {},
  i,
  filePath,
  urlBuilder,
  readOnly,
  url,
  softRemove
}) => {
  const fileUrl = filePath ? file[filePath] : file;
  const [isRemoving, setIsRemoving] = useState(false);
  const [alert, setAlert] = useState(undefined);

  url = url ?? endpoint.removePrescription;

  urlBuilder =
    urlBuilder ??
    ((data) => {
      return URL.createObjectURL(data);
    });

  const removePrescription = useCallback(
    (id, onRemove) => {
      if (softRemove) {
        onRemove(id);
        return;
      }
      http.post({
        url: url + id,
        before: () => {
          setIsRemoving(true);
        },
        successed: (data) => {
          onRemove(id);
        },
        failed: (data, message) => {
          setAlert({
            type: "warn",
            text: message || "Failed to remove. Try again.",
          });
        },
        always: () => {
          setIsRemoving(false);
        },
      });
    },
    [url]
  );

  const removeHandler = (id) => {
    if (isRemoving) return;
    removePrescription(id, onRemove);
  };

  const alertCloseHandler = () => {
    setAlert(undefined);
  };

  return (
    <Fragment>
      <div
        className={`flex column justify-between ${classes["preview-box"]} p-4 round-corner`}
      >
        <img src={urlBuilder(fileUrl)} alt="" />
        {!readOnly && (
          <p onClick={removeHandler.bind(null, file.id)}>
            {isRemoving ? "Removing" : "Remove"}
          </p>
        )}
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

export default PreviewBox;
