import { Fragment } from "react";
import Card from "../utilities/Card/Card";

const SideEffects = ({ info, className }) => {
  if (!info) return <Fragment />;

  const subItem = (item) => (
    <div>
      <h4 className="mb-8 mt-12 t-14 t-bold">{item.Header}</h4>
      <ul className='ml-16'>
        {item.Items?.map((text) => (
          <li className="mb-12 t-14">{text}</li>
        ))}
      </ul>
    </div>
  );

  return (
    <Card className={className}>
      <h4 className="mb-12 t-uppercase t-bold t-14 t-primary">{info.Header}</h4>
      {info.Text?.map((text) => (
        <p className="t-justify mb-12 t-14 line-height">{text}</p>
      ))}
      {info.Items.map((item) => subItem(item))}
    </Card>
  );
};

export default SideEffects;

