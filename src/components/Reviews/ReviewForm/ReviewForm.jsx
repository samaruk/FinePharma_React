import { Fragment, useContext, useState } from "react";
import Card from "../../utilities/Card/Card";
import InputControl from "../../utilities/InputControl/InputControl";
import styles from "./reviewForm.module.css";
import AuthContext from "../../../store/auth-context";
import AuthForms from "../../AuthForms/AuthForms";

const ReviewForm = ({ onAddReview, isLoading }) => {
  const [text, setText] = useState("");
  const [isInvalid, setIsInvalid] = useState(false);
  const [showAuthForm, setShowAuthForm] = useState(false);
  const authCtx = useContext(AuthContext);

  const addReviewHandler = () => {
    if (!authCtx.isLoggedIn) {
      setShowAuthForm(true);
      return;
    }

    if (text.length < 1) {
      setIsInvalid(true);
      return;
    }

    onAddReview(text, undefined, reset);
  };

  const textChangeHandler = ({ target }) => {
    setText(target.value);
  };

  const closeHandler = () => {
    setShowAuthForm(false);
  };

  const focusHandler = () => {
    setIsInvalid(false);
  };

  const reset = () => {
    setText('')
  }

  return (
    <Fragment>
      <Card className={`mb-8 p-16 ${styles["review-form"]}`}>
        <div className="form__control mb-8">
          <InputControl
            name={"review"}
            required
            placeholder="Write here..."
            className="w-350"
            onChange={textChangeHandler}
            onFocus={focusHandler}
            value={text}
            error={isInvalid && "Empty review can not be post"}
          />
        </div>
        <div className="flex justify-end">
          <button
            className={`brick fill primary round-corner relative overflow-hidden w-100 ${
              isLoading && "loading-button"
            }`}
            onClick={addReviewHandler}
            disabled={isLoading}
          >
            {isLoading ? "Posting" : "Post"}
            {isLoading && <span className="loading loading-5"> </span>}
          </button>
        </div>
      </Card>
      {showAuthForm && (
        <AuthForms onClose={closeHandler} onLoginSuccess={closeHandler} />
      )}
    </Fragment>
  );
};

export default ReviewForm;
