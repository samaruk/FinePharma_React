import classes from "./Steps.module.css";
import { useState, useEffect, Fragment } from "react";
import { orderStatus } from "../../../services/data-service";

const STEPS = [];
for (const key in orderStatus) {
  if(orderStatus[key].toLowerCase() !== 'cancelled' && orderStatus[key].toLowerCase() !== 'refunded')
  STEPS.push({ status: orderStatus[key] });
}

const Steps = ({ activeStep = 'pending', marginBottom }) => {
  const [fillerWidth, setFillerWidth] = useState(0);
  const [fillerHeight, setFillerHeight] = useState(0);

  const activeIndex = STEPS.findIndex(
    (step) => step.status.toLowerCase() === activeStep.toLowerCase()
  );
  const completed = ( 100 / STEPS.length) * (activeIndex);
  const isFinished = activeIndex === STEPS.length - 1;

  useEffect(()=>{
    setTimeout(()=> {
      if(!isFinished){
        setFillerWidth(`calc(${completed}% + ${2*activeIndex + 1.2}rem)`);
        setFillerHeight(`calc(${completed}% + ${1*activeIndex + 0}rem)`);
      } else {
        setFillerWidth(`${100}%`);
        setFillerHeight(`${100}%`);
      }
    }, 50)
  }, [completed, activeIndex, isFinished]);

  return (
    
    <Fragment>
      <div className={`${classes.steps} ${classes.wide}`} style={{ marginBottom }}>
        {STEPS.map((step, i) => (
          <div className={`${classes.step}`} key={i}>
            <p
              className={`${classes['step__counter']} ${i < activeIndex && classes.passed} ${
                i === activeIndex  && isFinished ? classes.passed :  i === activeIndex && classes.active
              }`}
            >
              {i + 1}
            </p>
            <div className={classes.details}>
              <h5>{step.status}</h5>
            </div>
          </div>
        ))}
        <div className={classes.line}>
          <div className={classes.filler} style={{ width: `${fillerWidth}` }}></div>
        </div>
      </div>
      <div className={`${classes.steps} ${classes.mobile}`} style={{ marginBottom }}>
        {STEPS.map((step, i) => (
          <div className={`${classes.step}`} key={i}>
            <p
              className={`${classes['step__counter']} ${i < activeIndex && classes.passed} ${
                i === activeIndex  && isFinished ? classes.passed :  i === activeIndex && classes.active
              }`}
            >
              {i + 1}
            </p>
            <div className={classes.details}>
              <h5>{step.status}</h5>
            </div>
          </div>
        ))}
        <div className={classes.line}>
          <div className={classes.filler} style={{ height: `${fillerHeight}` }}></div>
        </div>
      </div>
    </Fragment>
  );
};

export default Steps;
