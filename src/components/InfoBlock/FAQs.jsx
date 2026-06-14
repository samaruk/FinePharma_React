import { Fragment } from "react";
import Card from "../utilities/Card/Card";

const FAQs = ({ info, className, card }) => {
  if (!info) return <Fragment />;

  const content = (
    <Fragment>
      <h4 className="mb-12 t-uppercase t-bold t-14 t-primary">{info.Header}</h4>
      {info.Items?.map((item) => (
        <Fragment>
          <h4 className="mb-8 mt-12 t-14 t-bold">{item.Question}</h4>
          {item.Answer?.map((text) => (
            <p className="t-justify mb-12 t-14 line-height">{text}</p>
          ))}
        </Fragment>
      ))}
    </Fragment>
  );

  if (card) {
    return <Card className={className}>{content}</Card>;
  }

  if (!card) {
    <div className={className}>{content}</div>;
  }
};

export default FAQs;
