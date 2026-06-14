import classes from "./OrderProductsTable.module.css";

const OrderProductsTable = ({ products, onRemoveHanler }) => {
  const emptyTableMessage = (
    <tr>
      <td colSpan={5}>
        <div className="brick label warning">
          <p className="t-14 t-bold t-center">No Product Added!</p>
        </div>
      </td>
    </tr>
  );

  return (
    <div className={classes["order-table"]}>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Unit Price</th>
            <th>Quantity</th>
            <th>Total Price</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.length === 0
            ? emptyTableMessage
            : products.map((product) => (
                <tr key={product.id}>
                  <td>{product.name}</td>
                  <td>{product.price}</td>
                  <td>{product.quantity}</td>
                  <td>{(product.amount).toFixed(2)}</td>
                  <td>
                    <button className="brick outline warning small" onClick={() => onRemoveHanler(product)}>
                      X
                    </button>
                  </td>
                </tr>
              ))}
        </tbody>
      </table>
    </div>
  );
};

export default OrderProductsTable;
