import InputControl from "../utilities/InputControl/InputControl";
import AuthContext from "../../store/auth-context";
import Card from "../utilities/Card/Card";
import "./Profile.css";
import { Fragment, useCallback, useContext, useState } from "react";
import profilePicture from "../../images/member.jpg";
import { http } from "../../services/httpService";
import { endpoint } from "../../lib/endpoints";
import Alert from "../utilities/Alert/Alert";

const Profile = () => {
  const { user, updateUser: updateLoggedInUser, updateImage } = useContext(AuthContext);
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email || "");
  const [image, setImage] = useState(user.image ? user.image : profilePicture);
  const [isImageInvalid, setIsImageInvalid] = useState(false);
  const [imageIsTouched, setImageIsTouched] = useState(false);
  const [displayImage, setDisplayImage] = useState(
    user.image ? (window.BaseUrl + user.image) : profilePicture
  );
  const [isUploading, setIsUploading] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [alert, setAlert] = useState(undefined);
  const [emaiInputIsInValid, setEmailInputIsInvalid] = useState(false);

    const imageIsValid = imageIsTouched && !isImageInvalid

  const nameChangeHandler = ({ target }) => {
    setName(target.value);
  };

  const emailChangeHandler = ({ target }) => {
    setEmail(target.value);
  };

  const imageBlurHandler = () => {
    setImageIsTouched(true);
  }

  const emailBlurHandler = () => {
    setEmailInputIsInvalid(email.length > 0 && !email.includes("@"));
  };

  const imageChangeHandler = ({ target }) => {
    setIsImageInvalid(false);
    const file = target.files[0];

    if (!file) return;

    const allowedExtensions = ["jpg", "jpeg", "png"];

    const subs = file.name.toLowerCase().split(".");
    if (!allowedExtensions.includes(subs[subs.length - 1])) {
      setIsImageInvalid(true);
      return false;
    }

    setImage(target.files[0]);
    setDisplayImage(URL.createObjectURL(target.files[0]));
  };

  const save = (e) => {
    e.preventDefault();

    if (user.name !== name || user.email !== email) {
      updateProfile();
    }

    if (imageIsValid && image !== user.image) {
      uploadImage();
    }
  };

  const uploadImage = useCallback(() => {
    http.file({
      url: endpoint.postProfilePicture,
      payload: { Img: image, UserId: user.id, ActivityId: window.ActivityId },
      before: () => {
        setIsUploading(true);
      },
      successed: (data) => {
        updateImage(data);
      },
      failed: (data, message) => {
        setAlert({ type: "warn", text: message });
      },
      always: () => {
        setIsUploading(false);
        setImageIsTouched(false);
      },
      map: (data) => {
        return data.Data;
      }
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, image]);

  const updateProfile = useCallback(() => {
    http.post({
      url: endpoint.updateProfile,
      payload: {
        UserId: user.id,
        Name: name,
        Email: email,
      },
      before: () => {
        setIsUpdating(true);
      },
      successed: (data) => {
        updateLoggedInUser({ name, email });
      },
      failed: (data, message) => {
        setAlert({ type: "warn", text: message });
      },
      always: () => {
        setIsUpdating(false);
      },
    });
  }, [user, name, email, updateLoggedInUser]);

  const alertCloseHandler = () => {
    setAlert(undefined);
  };

  return (
    <Fragment>
      <Card className="p-16 mt-8 relative overflow-hidden">
        <form className="user-profile-form">
          <div>
            <div className="form__control mb-16">
              <InputControl
                name={"user-name"}
                label={"Name"}
                error={undefined}
                value={name}
                onChange={nameChangeHandler}
              />
            </div>
            <div className="form__control">
              <InputControl
                name={"user-email"}
                label={"Email"}
                type="email"
                value={email}
                onChange={emailChangeHandler}
                onBlur={emailBlurHandler}
                error={emaiInputIsInValid && "Email format is incorrect"}
              />
            </div>
            <div className="form__control mb-16">
              <InputControl
                name={"user-phone"}
                label={"Phone Number"}
                error={undefined}
                disabled
                value={user.phone}
              />
            </div>
          </div>
          <div className="flex justify-between column align-center">
            <div>
              <div className="img mb-8">
                <img src={displayImage} alt="" className="w-full" />
              </div>
              {/* <p
                className="t-bold t-hover-underline t-secondary t-12 t-center pointer"
                onClick={removeImageHandler}
              >
                Remove
              </p> */}
            </div>

            <div className="flex justify-between align-end g-16">
              <div className="form__control mb-4">
                <InputControl
                  name={"user-picture"}
                  label={"Upload Photo"}
                  type="file"
                  onChange={imageChangeHandler}
                  onBlur={imageBlurHandler}
                  error={isImageInvalid && "Only JPG JPEG PNG format acceptable"}
                />
              </div>
              <button
                className={`brick fill primary round-corner mb-16 ${
                  (isUpdating || isUploading) &&
                  "loading-button relative overflow-hidden"
                }`}
                type="button"
                onClick={save}
                disabled={isUpdating || isUploading}
              >
                {isUpdating || isUploading ? "Saving" : "Save"}
                {(isUpdating || isUploading) && (
                  <span className="loading loading-5"> </span>
                )}
              </button>
            </div>
          </div>
        </form>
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

export default Profile;
