import { useState } from "react";
import useGoTop from "../../../hooks/use-go-top";
import Paginator from "../../Paginators/Paginators";
import OrderCard from "../OrderCard/OrderCard";
import classes from "./OrderList.module.css";

const OrderList = ({ orders, onUploadPrecripton }) => {
  const [goTop] = useGoTop();
  const pageSize = 5;
  const [pagedOrders, setPagedOrders] = useState(orders.slice(0, pageSize));

  const pageChangeHandler = (page) => {
    setPagedOrders(orders.slice((page - 1) * pageSize, page * pageSize));
    goTop({});
  };

  if (orders.length === 0) {
    return (
      <div className="brick label info">
        <p className="t-14 t-bold t-center">No Order Found!</p>
      </div>
    );
  }

  return (
    <div className={classes["order-list"]}>
      {pagedOrders.map((order) => (
        <OrderCard
          order={order}
          key={order.Id}
          onUploadPrecripton={onUploadPrecripton}
        />
      ))}
      <Paginator
        items={orders.length}
        pageItems={pageSize}
        onPageChange={pageChangeHandler}
      />
    </div>
  );
};

export default OrderList;
