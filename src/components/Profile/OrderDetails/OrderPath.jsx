import Chips from "../../utilities/Chips/Chips";
import Hightlight from '../../utilities/Hightlight/Hightlight';
import {Fragment} from "react";

const OrderPath = () => {
  return (
    <Fragment>
      <div className="flex justify-between align-center mb-12">
        <Chips type="positive">Order Placed</Chips>
        <Chips type="positive">Processing</Chips>
        <Chips type="info">Confirmed</Chips>
        <Chips type="hard">Packing</Chips>
        <Chips type="hard">Delivering</Chips>
        <Chips type="hard">Delivered</Chips>
      </div>
      <Hightlight type={'primary'} className='mb-12'>
        <p className='t-bold t-16 t-center'>We confirmed your order</p>
      </Hightlight>
    </Fragment>
  );
};

export default OrderPath;
