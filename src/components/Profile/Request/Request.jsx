import { useState, useCallback, Fragment, useRef, useContext } from "react";
import OrderSubmission from "../../OrderSubmission/OrderSubmission";
import Highlight from "../../utilities/Hightlight/Hightlight";
import InputControl from "../../utilities/InputControl/InputControl";
import RequestProductForm from "./RequestProductForm/RequestProductForm";
import RequsestProductTable from "./RequsestProductTable/RequsestProductTable";
import { http } from "../../../services/httpService";
import { endpoint } from "../../../lib/endpoints";
import Alert from "../../utilities/Alert/Alert";
import { sumAProperty } from "../../../helpers/utilies";
import BlockLoader from "../../Suspenses/BlockLoader";
import Popup from "../../utilities/Popup/Popup";
import PrescriptionSaved from "../../Popups/PrescriptionSaved/PrescriptionSaved";
import { useHistory } from "react-router-dom";
import Preview from "../../Preview/Preview";
import AuthContext from "../../../store/auth-context";
import AuthForms from "../../AuthForms/AuthForms";

const Request = () => {
  const authCtx = useContext(AuthContext);
  const [products, setProducts] = useState([]);
  const [description, setDescription] = useState("");
  const [files, setFiles] = useState([]);
  const [isImageInvalid, setIsImageInvalid] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [alert, setAlert] = useState(undefined);
  const [isPopupVisible, setIsPopupVisible] = useState(false);
  const history = useHistory();
  const fileRef = useRef();
  const [authFormIsShown, setAuthFormIsShown] = useState(false);
  
  let formIsValid = false;
  if (products.length > 0) {
    formIsValid = true;
  }

  const postPrescription = useCallback((file, remarks) => {
    http.file({
      url: endpoint.postPrescription,
      payload: {
        Img: file,
        From: "Upload Prescription",
        Description: "",
        activityId: window.ActivityId,
      },
      before: () => {},
      successed: (data) => {
        setFiles((prevState) => [...prevState, { image: file, id: data.Id }]);
      },
      failed: (data, message) => {
        setAlert({ type: "warn", text: message });
      },
      always: () => {},
      map: (data) => {
        return data;
      },
    });
  }, []);

  const filesChangeHandler = ({ target }) => {
    const file = target.files[0];

    if (!file) return;

    const allowedExtensions = ["jpg", "jpeg", "png", "pdf", "doc", "docx"];

    const subs = file.name.toLowerCase().split(".");
    if (!allowedExtensions.includes(subs[subs.length - 1])) {
      setIsImageInvalid(true);
      target.value = "";
      return false;
    }

    postPrescription(file);
    target.value = "";
  };

  const addProductHandler = (product) => {
    setProducts((prevState) => [...prevState, product]);
  };

  const removeProductHandler = (id) => {
    setProducts((prevState) => prevState.filter((p) => p.id !== id));
  };

  const descriptionHandler = ({ target }) => {
    setDescription(target.value);
  };

  const postRequest = useCallback((products = [], files, note) => {
    http.post({
      url: endpoint.postRequsetOrder,
      payload: {
        TotalItem: products.length,
        TotalQuantity: sumAProperty(products, "quantity"),
        Items: products.map((product, i) => ({
          Name: product.name,
          Strength: product.strength,
          Quantity: product.quantity,
          Position: i + 1,
        })),
        ImgId: files.map((file) => file.id),
        ActivityId: window.ActivityId,
        Remarks: note,
      },
      before: () => {
        setIsSending(true);
      },
      successed: (data) => {
        setIsPopupVisible(true);
        setDescription("");
        setProducts([]);
        setFiles([]);
      },
      failed: () => {},
      always: () => {
        setIsSending(false);
      },
    });
  }, []);

  const submitHandler = () => {
    // if (products.length === 0) {
    //   window.alert("Please add product names and quantity to request");
    // }

    if (!formIsValid) {
      return false;
    }

    if (!authCtx.isLoggedIn) {
      setAuthFormIsShown(true);
      return;
    }

    postRequest(products, files, description);

    formIsValid = false;
  };

  const removeFileHandler = (id) => {
    setFiles((prevState) => prevState.filter((file, i) => file.id !== id));
  };

  const alertCloseHandler = () => {
    setAlert(undefined);
  };

  const popupCloseHandler = () => {
    setIsPopupVisible(false);
  };

  const okHandler = () => {
    setIsPopupVisible(false);
  };

  const viewOrderHandler = () => {
    history.push(`/profile/order/details/${2255}`);
  };

  const authFormCloseHandler = () => {
    setAuthFormIsShown(false);
  };

  const loginSuccessHandler = () => {
    setAuthFormIsShown(false);
    postRequest(products, files, description);
    formIsValid = false;
  };

  const loader = (
    <div className="bg-white-o-6 absolute w-full h-full left-top">
      <BlockLoader></BlockLoader>
    </div>
  );

  return (
    <Fragment>
      <div className="mt-8 relative">
        <Highlight type="info" className="mb-16 t-center">
          <p className="line-height">
            <strong>Note: </strong>Product availability & price will be
            confirmed over Phone/E-mail/Whatsapp. Delivery Charge within Dhaka
            City 80TK & outside Dhaka 120TK.
          </p>
        </Highlight>
        <RequestProductForm onAddProduct={addProductHandler} />
        <RequsestProductTable
          products={products}
          onRemoveProduct={removeProductHandler}
        />
        <Preview
          files={files}
          onRemove={removeFileHandler}
          filePath={"image"}
          keyPath={"id"}
          urlBuilder={(url) => URL.createObjectURL(url)}
          url={endpoint.removePrescription}
          fileInput={fileRef}
        />
        <div className="flex justify-between align-end wrap m-res">
          <div className="form__control mb-16 flex">
            <InputControl
              name={"prescription"}
              label={"Upload Prescription"}
              required
              className="brick"
              type="file"
              multiple
              onChange={filesChangeHandler}
              error={isImageInvalid && "Only JPG JPEG PNG format acceptable"}
              ref={fileRef}
            />
          </div>
          <div className="form__control mb-16">
            <InputControl
              name={"description"}
              label={"Desription"}
              required
              className="brick"
              type="text"
              value={description}
              onChange={descriptionHandler}
              error={""}
            />
          </div>
        </div>
        <OrderSubmission onSubmit={submitHandler} />
        {isSending && loader}
      </div>
      {alert && (
        <Alert
          type={alert.type}
          text={alert.text}
          onClose={alertCloseHandler}
        />
      )}
      {isPopupVisible && (
        <Popup title="Request Order Sent" onClose={popupCloseHandler}>
          <PrescriptionSaved
            onOk={okHandler}
            onViewOrder={viewOrderHandler}
            text={"Request order sent successfully!"}
          />
        </Popup>
      )}

      {authFormIsShown && (
        <AuthForms
          onClose={authFormCloseHandler}
          onLoginSuccess={loginSuccessHandler}
        />
      )}
    </Fragment>
  );
};

export default Request;
