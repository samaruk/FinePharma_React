import classes from "../../../Order/OrderProductsTable/OrderProductsTable.module.css";
const RequsestProductTable = ({ products = [], onRemoveProduct }) => {
  const removeProductHandler = (product) => {
    onRemoveProduct(product.id);
  };

  const emptyTableMessage = (
    <tr>
      <td colSpan={5} rowSpan={5}>
        <div className="brick label info">
          <p className="t-14 t-bold t-center">No Product Added!</p>
        </div>
      </td>
    </tr>
  );

  return (
    <div className={`${classes["order-table"]} mb-16`}>
      {products.length === 0 && (
        <h4 className="t-bold t-center">No Product added yet!</h4>
      )}
      {products.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Strength</th>
              <th>Quantity</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0
              ? emptyTableMessage
              : products.map((product) => (
                  <tr key={product.id}>
                    <td>{product.name}</td>
                    <td>{product.strength}</td>
                    <td>{product.quantity}</td>
                    <td>
                      <button
                        className="brick outline warning small"
                        onClick={removeProductHandler.bind(null, product)}
                      >
                        X
                      </button>
                    </td>
                  </tr>
                ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default RequsestProductTable;
