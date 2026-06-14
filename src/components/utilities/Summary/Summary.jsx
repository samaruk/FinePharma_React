import { useState } from "react";
import A from "../A/A";
import classes from "./Summary.module.css";

const Summary = ({ children, displayChar = 25, className, ...rest }) => {
  const [fullTextIsVisible, setFullTextIsVisible] = useState(false);

  let displayText = children;
  if (!fullTextIsVisible && displayText.length > displayChar) {
    displayText = children.substring(0, displayChar) + "...";
  }

  const btnText = fullTextIsVisible ? "Hide" : "Show more";
  

  const toggleFullText = () => {
    setFullTextIsVisible((prevState) => !prevState);
  };

  return (
    <p {...rest} className={`${className} ${classes.summary}`}>
      {displayText}
      <A className={classes["toggle-btn"]} onClick={toggleFullText}>
        {displayText > displayChar && btnText}
      </A>
    </p>
  );
};

export default Summary;
