import { Fragment } from "react";
import Card from "../utilities/Card/Card";

const Introduction = ({ info, className, card }) => {
  if (!info) return <Fragment />;
  
  return (
    <Card className={className}>
      <h4 className="mb-12 t-uppercase t-bold t-14 t-primary">{info.Header}</h4>
      {info.Items?.map(text => <p className="t-justify mb-12 t-14 line-height">{text}</p>)}
    </Card>
  );
};

export default Introduction;
