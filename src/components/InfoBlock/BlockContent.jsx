import { Fragment } from "react";
import InfoBlock from "./InfoBlock";

const BlockContent = ({ data, sub }) => {
  const mainHeaderClasses = "mb-12 t-uppercase t-bold t-14 t-primary";
  const subHederClases = "mb-8 mt-12 t-14 t-bold";
    
  return (
    <Fragment>
      <h4 className={sub ? subHederClases : mainHeaderClasses}>
        {data.Header}
      </h4>
      {data.Text?.map(text => <p className="t-justify mb-12 t-14 line-height">{text}</p>)}
      {data.Items && <InfoBlock info={data.Items} sub={true} />}
    </Fragment>
  );
};

export default BlockContent;
