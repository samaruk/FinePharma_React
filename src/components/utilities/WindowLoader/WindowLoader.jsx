import { Fragment, useEffect } from "react";
import { createPortal } from "react-dom";
import classes from "./WindowLoader.module.css";
import LoadingSpinner from "../LoadingSpinner/LoadingSpinner";

const WindowLoader = ({ when }) => {
  const windowLoaderEl = document.querySelector("#window-loader");

  useEffect(() => {
    if (when) {
      document.querySelector("body").style.position = "fixed";
    } else {
      document.querySelector("body").style.position = "unset";
    }
  }, [when]);

  return (
    <Fragment>
      {createPortal(
        when && (
          <div className={classes.overlay}>
            <LoadingSpinner />
          </div>
        ),
        windowLoaderEl
      )}
    </Fragment>
  );
};

export default WindowLoader;
