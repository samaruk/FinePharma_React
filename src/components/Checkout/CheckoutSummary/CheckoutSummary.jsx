import { useHistory } from "react-router";
import CheckoutProduct from "./CheckoutProduct/CheckoutProduct";
import CheckoutTabNav from "../CheckoutTabNav/CheckoutTabNav";
import { Fragment, useContext, useRef, useState } from "react";
import CheckoutContext from "../../../store/checkout-context";
import InputControl from "../../utilities/InputControl/InputControl";
import Card from "../../utilities/Card/Card";
import Preview from "../../Preview/Preview";
import CartContext from "../../../store/cart-context";
import { http } from "../../../services/httpService";
import { endpoint } from "../../../lib/endpoints";
import Alert from "../../utilities/Alert/Alert";
import LoadingSpinner from "../../utilities/LoadingSpinner/LoadingSpinner";

const CheckoutSummary = ({ next, products }) => {
  const history = useHistory();
  const checkoutCtx = useContext(CheckoutContext);
  const cartCtx = useContext(CartContext);
  const [isImageInvalid, setIsImageInvalid] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [alert, setAlert] = useState(undefined);
  const fileRef = useRef();
  let colspan = 4;
  
  if(window.innerWidth < "570"){
    colspan = 3
  }

  const gotoHome = () => {
    history.push("/");
  };

  const nextTab = () => {
    next();
  };

  const autoOrderChangeHandler = ({ target }) => {
    checkoutCtx.autoOrderChangeHandler(target.checked);
  };

  const fileChangeHandler = ({ target }) => {
    const file = target.files[0];

    target.value = '';

    if (!file) return;

    const allowedExtensions = ["jpg", "jpeg", "png", "pdf", "doc", "docx"];

    const subs = file.name.toLowerCase().split(".");
    if (!allowedExtensions.includes(subs[subs.length - 1])) {
      setIsImageInvalid(true);
      return false;
    }

    uploadPrescription(file);
  };

  const uploadPrescription = (file) => {
    http.file({
      url: endpoint.postPrescription,
      payload: {
        Img: file,
        From: "Upload Prescription",
        Description: "",
        activityId: window.ActivityId,
      },
      before: () => {
        setIsUploading(true);
      },
      successed: (data) => {
        checkoutCtx.storePrescription({ image: file, id: data.Id });
      },
      failed: (data, message) => {
        setAlert({ type: "warn", text: message });
      },
      always: () => {
        setIsUploading(false);
      },
      map: (data) => {
        return data;
      },
    });
  };

  const removePrescriptionHandler = (id) => {
    checkoutCtx.removePresciption(id);
  };

  const alertCloseHandler = () => {
    setAlert(undefined);
  };
  
  return (
    <Fragment>
      <div>
        {checkoutCtx.orderPageRemarks}
        <h3 className="t-uppercase t-14 mb-8">Product information</h3>
        <div className="cart-products-table mb-16">
          <table className="brick primary mb-16">
            <thead>
              <tr>
                <th>Image</th>
                <th>Product Name</th>
                <th>Unit Price</th>
                <th>Quantity</th>
                <th>Amount</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <CheckoutProduct product={product} key={product.id} />
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={colspan}>
                  <div className="t-14 t-bold t-right">Total Amount</div>
                </td>
                <td>
                  <div className="t-14 t-bold t-right">
                    {cartCtx.discountedAmount.toMoney()} Tk
                  </div>
                </td>
                <td></td>
              </tr>
            </tfoot>
          </table>
          {/* upload prescriptions */}
          <Card className="mb-16 mx-4 relative">
            {checkoutCtx.prescriptions.length > 0 && (
              <div className="mb-8 mx-4">
                <Preview
                  files={checkoutCtx.prescriptions}
                  keyPath={"id"}
                  filePath={"image"}
                  onRemove={removePrescriptionHandler}
                  fileInput={fileRef}
                />
              </div>
            )}
            <h4 className="t-uppercase t-14 mb-4">Upload Prescription</h4>
            <div className="form__control flex">
              <InputControl
                name={"presription-upload"}
                type="file"
                onChange={fileChangeHandler}
                error={isImageInvalid && "Only JPG JPEG PNG format acceptable"}
                ref={fileRef}
              />
            </div>
            {isUploading && (
              <div className="center absolute w-full h-full left-top bg-white-o-6">
                <LoadingSpinner />
              </div>
            )}
          </Card>
          {/* upload prescriptions */}
          <div className="mb-16">
            <h4 className="t-uppercase t-14 mb-4">Auto Order</h4>
            <div className="label brick primary flex justify-start align-center gc-16 my-8">
              <label htmlFor="auto-order" className="flex g-8 align-center">
                <input
                  type="checkbox"
                  name="autoOrder"
                  id="auto-order"
                  onChange={autoOrderChangeHandler}
                  checked={checkoutCtx.autoOrderIsActive}
                />{" "}
                <span className="t-bold">Auto reorder after 28days</span>
              </label>
            </div>
          </div>
        </div>
        <CheckoutTabNav
          firstBtnText="Continue Shopping"
          secondBtnText="Proceed To Checkout"
          onFirstBtnClick={gotoHome}
          onSecondBtnClick={nextTab}
        />
      </div>
      {alert && (
        <Alert
          type={alert.type}
          text={alert.text}
          onClose={alertCloseHandler}
        />
      )}
    </Fragment>
  );
};

export default CheckoutSummary;
