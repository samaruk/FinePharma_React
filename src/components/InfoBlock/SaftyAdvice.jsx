import breastFeeding from "../../icons/breast-feeding.svg";
import alcohol from "../../icons/alcohol.svg";
import pregnancy from "../../icons/pregnant-woman.svg";
import driving from "../../icons/car.svg";
import kidney from "../../icons/kidney.svg";
import liver from "../../icons/liver.svg";
import { Fragment } from "react";
import Card from "../utilities/Card/Card";
import Chips from "../utilities/Chips/Chips";

const LABEL_ICON_ENUM = {
  alcohol,
  pregnancy,
  "breast feeding": breastFeeding,
  driving,
  kidney,
  liver,
};

const LABEL_COLOR_ENUM = {
  caution: "caution",
  "safe if prescribed": "positive",
  unsafe: "warn",
};

const HowItWorks = ({ info, className, card }) => {
  if (!info) return <Fragment />;

  const subItem = (item) => (
    <li className="mb-8 ml-12">
      <div className="flex justify-start align-center gc-16 mb-12">
        <div className="img brick icon big">
          <img src={LABEL_ICON_ENUM[item.Text.toLowerCase()]} alt={item.Text} />
        </div>
        <h6 className="t-bold t-14">{item.Text}</h6>
        <Chips type={LABEL_COLOR_ENUM[item.Label.toLowerCase()]}>{item.Label}</Chips>
      </div>
      <p className="t-justify mb-12 t-14 line-height">{item.Description}</p>
    </li>
  );

  const content = (
    <Fragment>
      <h4 className="mb-12 t-uppercase t-bold t-14 t-primary">{info.Header}</h4>
      {info.Text?.map((text) => (
        <p className="t-justify mb-12 t-14 line-height">{text}</p>
      ))}
      <ul className='no-list-style'>{info.Items?.map((item) => subItem(item))}</ul>
    </Fragment>
  );

  if (card) {
    return <Card className={className}>{content}</Card>;
  }

  if (!card) {
    <div className={className}>{content}</div>;
  }
};

export default HowItWorks;
