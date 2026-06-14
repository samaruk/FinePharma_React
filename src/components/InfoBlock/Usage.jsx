import { Fragment } from "react";
import Card from "../utilities/Card/Card";

const Usage = ({ info, className, card }) => {
  if (!info) return <Fragment />;

  const content = (
    <Fragment>
      <h4 className="mb-12 t-uppercase t-bold t-14 t-primary">{info.Header}</h4>
      <ul className='ml-16'>
        {info.Items?.map((item) => (
          <li className="mb-12 t-14">{item.Prefix}{" "}{item.Name}</li>
        ))}
      </ul>
    </Fragment>
  );

  if (card) {
    return <Card className={className}>{content}</Card>;
  }

  if (!card) {
    return <div className={className}>{content}</div>;
  }
};

export default Usage;
