import { Fragment } from "react";
import RequestItem from "./RequestItem";

const RequestList = ({ list }) => {
  return (
    <Fragment>
      {list.length === 0 && <h4 className="m-16 t-center t-secondary">No Requested Order found!</h4> }
      {list.map((item, i) => (
        <RequestItem item={item} key={item.Id} i={i+1}/>
      ))}
    </Fragment>
  );
};

export default RequestList;
