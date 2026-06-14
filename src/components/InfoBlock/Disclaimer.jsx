import { Fragment } from "react";
import Card from "../utilities/Card/Card";

const Disclaimer = ({ info, className, card }) => {
  const header = (
    <h4 className="mb-12 t-uppercase t-bold t-14 t-primary">Disclaimer</h4>
  );

  let content;

  if (!info) {
    content = (
      <Fragment>
        {header}
        <p className="t-justify t-14 line-height">
          The Information Provided Here Is For Informational Purposes Only. This
          May Not Cover All Possible Side Effects, Drug Interactions Or Warnings
          Or Alerts. Please Consult Your Doctor And Discuss All Your Queries
          Related To Any Disease Or Medicine. We Intend To Support, Not Replace,
          The Doctor-Patient Relationship.
        </p>
      </Fragment>
    );
  }

  if (info) {
    content = (
      <Fragment>
        {header}
        {info.Items?.map((item) => (
          <p className="t-justify mb-12 t-14 line-height">{item.Text}</p>
        ))}
      </Fragment>
    );
  }

  if (card) {
    return <Card className={className}>{content}</Card>;
  }

  if (!card) {
    <div className={className}>{content}</div>;
  }
};

export default Disclaimer;
