import { Fragment, useState } from "react";
import { http } from "../../../services/httpService";
import Card from "../../utilities/Card/Card";
import InputControl from "../../utilities/InputControl/InputControl";
import Alert from "../../utilities/Alert/Alert";
import { endpoint } from "../../../lib/endpoints";

const isNotEmpty = (v) => {
  return v.trim().length > 0;
};

const ContactForm = () => {
  const [alert, setAlert] = useState(undefined);
  const [isSending, setSending] = useState(false);

  const [name, setName] = useState("");
  const [nameTouched, setNameTouched] = useState(false);

  const [email, setEmail] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);

  const [phone, setPhone] = useState("");
  const [phoneTouched, setPhoneTouched] = useState(false);

  const [message, setMessage] = useState("");
  const [messageTouched, setMessageTouched] = useState(false);

  const nameIsValid = isNotEmpty(name);
  const nameInputIsInvalid = !nameIsValid && nameTouched;

  const emailIsValid = email.length > 0 ? email.trim().includes("@") : true;
  const emailInputIsInvalid = !emailIsValid && emailTouched;

  const phoneIsValid = isNotEmpty(phone);
  const phoneInputIsInvalid = !phoneIsValid && phoneTouched;

  const messageIsValid = isNotEmpty(message);
  const messageInputIsInvalid = !messageIsValid && messageTouched;

  let formIsValid = false;
  if (nameIsValid && emailIsValid && phoneIsValid && messageIsValid) {
    formIsValid = true;
  }

  const nameChangeHandler = ({ target }) => {
    setName(target.value);
  };

  const emailChangeHandler = ({ target }) => {
    setEmail(target.value);
  };

  const phoneChangeHandler = ({ target }) => {
    setPhone(target.value);
  };

  const messageChangeHandler = ({ target }) => {
    setMessage(target.value);
  };

  const nameBlurHandler = () => {
    setNameTouched(true);
  };

  const emailBlurHandler = () => {
    setEmailTouched(true);
  };

  const phoneBlurHandler = () => {
    setPhoneTouched(true);
  };

  const messageBlurHandler = () => {
    setMessageTouched(true);
  };

  const send = () => {
    if (!nameIsValid) {
      setNameTouched(true);
    }
    if (!phoneIsValid) {
      setPhoneTouched(true);
    }
    if (!emailIsValid) {
      setEmailTouched(true);
    }
    if (!messageIsValid) {
      setMessageTouched(true);
    }

    if (!formIsValid) {
      return false;
    }

    http.post({
      url: endpoint.postContactForm,
      payload: {
        Name: name,
        Mobile: phone,
        Email: email,
        Massege: message,
        ActivityId: window.ActivityId,
      },
      before: () => {
        setSending(true);
      },
      successed: (data) => {
        setAlert({
          type: "positive",
          text: "Thanks for your interest!, We'll contact you soon.",
        });
      },
      failed: (data, message) => {
        setAlert({ type: "warn", text: message });
      },
      always: () => {
        setSending(false);
      },
    });

    setNameTouched(false);
    setEmailTouched(false);
    setPhoneTouched(false);
    setMessageTouched(false);

    setName("");
    setEmail("");
    setPhone("");
    setMessage("");

    formIsValid = false;
  };

  const alertCloseHandler = () => {
    setAlert(undefined);
  };

  return (
    <Fragment>
      <Card>
        <h4 className="t-uppercase mb-20 t-20w">
          WE ARE WAITING to hear from you
        </h4>
        <div className="form-row-1 flex justify-between wrap g-16 ">
          <div className="mb-12 w-50p">
            <div className="form__control">
              <InputControl
                name={"name"}
                label={"Name"}
                value={name}
                onChange={nameChangeHandler}
                error={nameInputIsInvalid ? "Name is required" : " "}
                onBlur={nameBlurHandler}
              />
            </div>
          </div>
          <div className="mb-12 w-50p">
            <div className="form__control">
              <InputControl
                name={"email"}
                label={"Email"}
                value={email}
                onChange={emailChangeHandler}
                error={emailInputIsInvalid ? "Your email is correct" : " "}
                onBlur={emailBlurHandler}
              />
            </div>
          </div>
        </div>
        <div className="mb-12">
          <div className="form__control">
            <InputControl
              name={"phone"}
              label={"Phone Number"}
              value={phone}
              onChange={phoneChangeHandler}
              error={
                phoneInputIsInvalid ? "Number is not in correct format" : " "
              }
              onBlur={phoneBlurHandler}
            />
          </div>
        </div>
        <div className="mb-12">
          <div className="form__control h-100p">
            <div className="form__control--text-area h-100p">
              <label htmlFor="message" className="">
                Message
              </label>
              <textarea
                name="message"
                id="message"
                value={message}
                onChange={messageChangeHandler}
                onBlur={messageBlurHandler}
              ></textarea>
              <div className="alert alert-error">
                {messageInputIsInvalid ? "Can't send empty message" : " "}
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-end">
          <button
            className={`brick primary fill relative overflow-hidden ${
              isSending && "loading-button"
            }`}
            onClick={send}
            disabled={isSending}
          >
            {isSending ? "Sending Message" : "Send Message"}
            {isSending && <span className="loading loading-5"></span>}
          </button>
        </div>
      </Card>
      {alert && (
        <Alert
          type={alert.type}
          text={alert.text}
          onClose={alertCloseHandler}
        ></Alert>
      )}
    </Fragment>
  );
};

export default ContactForm;
