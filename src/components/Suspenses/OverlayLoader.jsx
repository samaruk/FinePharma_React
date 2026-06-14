import classes from "./OverlayLoader.module.css";
import overlay from "./Overlay.module.css";
import LoadingSpinner from "../utilities/LoadingSpinner/LoadingSpinner";

const OvlerlayLoader = () => {
  // const alertEl = document.querySelector("#alert");
  // document.querySelector("body").style.position = "fixed";

  return <div className={overlay.overlay}>
      <div className={classes['overlay-loader']}>
          <LoadingSpinner />
      </div>
  </div>;
};

export default OvlerlayLoader;
