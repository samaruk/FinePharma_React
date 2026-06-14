import { Fragment } from "react";
import Card from "../utilities/Card/Card";
import BlockContent from "./BlockContent";

const InfoBlock = ({ info, card, className, sub }) => {

  if(!info){
    return <Fragment /> 
  }

  if (card) {
    return (
      <Card className={className}>
        {info.map((data, i) => (
          <BlockContent data={data} key={i} sub={sub}/>
        ))}
      </Card>
    );
  }

  if (!card) {
    return (
      <div className={className}>
        {info.map((data, i) => (
          <BlockContent data={data} key={i} sub={true}/>
        ))}
      </div>
    );
  }
};

export default InfoBlock;
