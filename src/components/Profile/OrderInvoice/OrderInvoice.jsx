import classes from "./Invoice.module.css";
import logo from "../../../images/Fine Pharma3.png";

const OrderInvoice = ({
  orderNo,
  phone,
  userName,
  orderDate,
  today,
  products,
  subTotal,
  payable,
  couponDiscount,
  discount,
  couponCode,
  deliveryChange,
  address = {},
}) => {
  const orderValue = subTotal - couponDiscount - discount;
  const addressText = `
  ${address.text && address.text}
  ${address.upzila && address.upzila}
  ${address.district && address.district}
  ${address.division && address.division}`;

  return (
    <div className={classes.invoice}>
      <h1>Purchase Invoice</h1>
      <div className={classes["invoice__top"]}>
        <div>
          <img src={logo} alt="img" className="logo" />
          <div>
            <h2>Fine Pharma Ltd</h2>
            <address>
              111, Shahid Tajuddin Ahmed Sharani,<br />
              Moughbazar, Dhaka
            </address>
          </div>
        </div>
        <div className={classes["general-info"]}>
          <table>
            <tbody>
              <tr>
                <td>
                  <strong>Name</strong>
                </td>
                <td>{userName}</td>
              </tr>
              <tr>
                <td>
                  <strong>Order no</strong>
                </td>
                <td>{orderNo}</td>
              </tr>
              <tr>
                <td>
                  <strong>Mobile</strong>
                </td>
                <td>{phone}</td>
              </tr>
              <tr>
                <td>
                  <strong>Order Date</strong>
                </td>
                <td>{orderDate}</td>
              </tr>
              <tr>
                <td>
                  <strong>Invoice Date</strong>
                </td>
                <td>{today}</td>
              </tr>
              <tr>
                <td>
                  <strong>Address</strong>
                </td>
                <td>{addressText}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div className={classes["invoice-mid"]}>
        <table>
          <thead>
            <tr>
              <th>sl</th>
              <th>Product</th>
              <th>Prescription</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Discount</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p, i) => (
              <tr>
                <td>{i + 1}</td>
                <td>
                  {p.Name}({p.Strength})
                </td>
                <td>
                  {p.IsPrescriptionRequired ? "Required" : "Not Required"}
                </td>
                <td>
                  {(p.UnitPrice -  (p.UnitPrice * p.Discount/100))?.toFixed(2)} Tk <br />
                  {p.Discount > 0 && (
                    <span className={classes.cross}>{p.UnitPrice.toFixed(2)} Tk</span>
                  )}
                </td>
                <td>{p.Quantity}</td>
                <td>{p.DiscountTotal.toFixed(2)}Tk</td>
                <td>{p.PayableAmount.toFixed(2)}Tk</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={classes["invoice__bottom"]}>
        <table className="table table-bordered small-table-sum">
          <tbody>
            <tr>
              <td>SubTotal</td>
              <td className="SubTotal-tab">{subTotal} Tk</td>
            </tr>
            <tr>
              <td>Disocunt</td>
              <td className="SubTotal-tab">-{discount} Tk</td>
            </tr>
            <tr>
              <td>Coupon Discount {couponCode && "(FINEFAST16)"}</td>
              <td className="SubTotal-tab">-{couponDiscount} Tk</td>
            </tr>
            <tr>
              <td>
                <strong>Total order value</strong>
              </td>
              <td>
                <strong>{orderValue.toFixed(2)} Tk</strong>
              </td>
            </tr>
            <tr>
              <td>Delivery charge</td>
              <td className="SubTotal-tab">{deliveryChange} Tk</td>
            </tr>
            <tr>
              <td>
                <strong>Payable Amount</strong>
              </td>
              <td className="SubTotal-tab">
                <strong>{payable.toFixed(2)} Tk</strong>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderInvoice;
