import { Fragment, useCallback, useState } from "react";
import Select from "../../utilities/Select/Select";
import Card from "../../utilities/Card/Card";
import { complainTypes } from "../../../services/data-service";
import { endpoint } from '../../../lib/endpoints';
import { http } from '../../../services/httpService';
import Alert from '../../utilities/Alert/Alert';

const isNotEmpty = (v) => v.length > 0;

const Complain = () => {
  const [complainType, setComplainType] = useState({});
  const [complainTouched, setComplainTouched] = useState(false);

  const [remarks, setRemarks] = useState("");
  const [remarksTouched, setRemarksTouched] = useState(false);

  const [isSending, setIsSending] = useState(false);

  const titleIsValid = complainType.id ? true : false;
  const titleInputIsInvalid = !titleIsValid && complainTouched;

  const remarksIsValid = isNotEmpty(remarks);
  const remarksInputIsInvalid = !remarksIsValid && remarksTouched;

  const [alert, setAlert] = useState(undefined);

  let formIsValid = false;
  if (remarksIsValid && titleIsValid) {
    formIsValid = true;
  }

  const remarksChangeHandler = ({ target }) => {
    setRemarks(target.value);
  };

  const titleBlurHandler = () => {
    setComplainTouched(true);
  };

  const remarksBlurHandler = () => {
    setRemarksTouched(true);
  };

  const postComplain = useCallback((type, text) => {
    http.post({
      url: endpoint.postComplain,
      payload: {
        ContentTitle: type.type,
        Content: text,
        ActivityId: window.ActivityId,
        Remarks: type.type
      },
      before: () => {
        setIsSending(true)
      },
      successed: (data) => {
        setAlert({type: 'positive', text: 'Complain submitted successfully'});
      },
      failed: (data, message) => {
        setAlert({type: 'warn', text: message});
      },
      always: () => {
        setIsSending(false);
      }
    })
  }, [])

  const submitHandler = () => {
    if (!titleIsValid) {
      setComplainTouched(true);
    }

    if (!remarksTouched) {
      setRemarksTouched(true);
    }

    if (!formIsValid) {
      return;
    }

    postComplain(complainType, remarks);

    setComplainTouched(false);
    setRemarksTouched(false);

    setComplainType({});
    setRemarks("");

    formIsValid = false;
  };

  const complainSelectHandler = (complain) => {
    setComplainType(complain);
  };

  const alertCloseHandler = () => {
    setAlert(undefined);
  }
  

  return (
    <Fragment>
      <Card className="mt-8">
        <div className="grid complain">
            <div className="form__control">
              <div className="form__control--text-area h-100p">
                <label htmlFor="remarks">Describe Your Complain</label>
                <textarea
                  name="remarks"
                  id="remarks"
                  value={remarks}
                  onChange={remarksChangeHandler}
                  onBlur={remarksBlurHandler}
                  rows={4}
                ></textarea>
                <div className="alert alert-error">
                  {remarksInputIsInvalid ? "Can't send empty message" : " "}
                </div>
              </div>
            </div>
          <div className="flex justify-between g-16 align-end complain-type-and-button">
            <Select
              className="w-full"
              label="The complain about..."
              name="complain"
              onSelect={complainSelectHandler}
              options={complainTypes}
              config={{ searchPath: "type", keyPath: "id", textPath: "type" }}
              previewText="Loading..."
              error={titleInputIsInvalid && "Complain type is required"}
              onBlur={titleBlurHandler}
              selectedOption={complainType}
            />
            <button
              className={`brick fill primary rounded-corner mb-12 w-full relative overflow-hidden ${
                isSending && "loading-button"
              }`}
              disabled={isSending}
              onClick={submitHandler}
            >
              {isSending ? "Sending" : "Send"}
              {isSending && <span className="loading loading-5 custom"></span>}
            </button>
          </div>
        </div>
      </Card>
      { alert && <Alert type={alert.type} text={alert.text} onClose={alertCloseHandler}></Alert> }
    </Fragment>
  );
};

export default Complain;
