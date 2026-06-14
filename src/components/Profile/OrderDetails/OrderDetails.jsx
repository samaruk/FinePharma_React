import {
  Fragment,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { useParams } from "react-router";
import PrescriptionFormModal from "../../Popups/PrescriptionFormModal/PrescriptionFormModal";
import Popup from "../../utilities/Popup/Popup";
import OrderInvoice from "../OrderInvoice/OrderInvoice";
import Steps from "../../utilities/Steps/Steps";
import Alert from "../../utilities/Alert/Alert";
import BlockLoader from "../../Suspenses/BlockLoader";
import AuthContext from "../../../store/auth-context";
import { humanizeShortDateTime } from "../../../helpers/utilies";
import { http } from "../../../services/httpService";
import { endpoint } from "../../../lib/endpoints";
import Card from "../../utilities/Card/Card";
import Preview from "../../Preview/Preview";
import LoadingSpinner from "../../utilities/LoadingSpinner/LoadingSpinner";
import AttachedPrescription from "../../Popups/AttachedPrescription/AttachedPrescription";
import { storageDict } from "../../../services/data-service";

const OrderDetails = () => {
  const btnRef = useRef();
  const { orderId } = useParams();
  const invoiceRef = useRef();
  const [formModalIsShown, setFormModalIsShown] = useState(false);
  const [alert, setAlert] = useState(undefined);
  const authCtx = useContext(AuthContext);
  const [gettingPres, setGettingPres] = useState(false);
  const [prescriptions, setPrescriptions] = useState([]);
  const [attachedPrescriptionIsShown, setAttachedPrescriptionIsShown] =
    useState(false);
  const [isFetching, setIsFetching] = useState(false);
  const [isGetting, setIsGetting] = useState(true);
  const [order, setOrder] = useState({});
  const [products, setProducts] = useState([]);


  const printInvoice = () => {
    localStorage.setItem(
      storageDict.invoice,
      JSON.stringify({
        orderNo: order.OrderNo,
        userName: authCtx.user.name,
        phone: authCtx.user.phone,
        orderDate: humanizeShortDateTime(order.CreatedAt),
        today: humanizeShortDateTime(`/Date(${new Date().getTime()})/`),
        products: products,
        subTotal: order.TotalAmount,
        payable: order.PayableAmount,
        couponDiscount: order.CouponDiscount,
        discount: order.Discount,
        couponCode: order.PromoCode,
        deliveryChange: order.ShippingCharge,
        address: {
          contactName: order.ComtactName,
          phone: order.ComtactPhone,
          email: order.ComtactEmail,
          text: order.ComtactAddress,
          upzila: order.Upazila,
          district: order.District,
          division: order.Province,
        },
      })
    );
    window.open("/invoice.html", "_blank");
  };

  const uploadPrescriptionHandler = () => {
    setFormModalIsShown(true);
  };

  const popupCloseHandler = () => {
    setFormModalIsShown(false);
  };

  const alertCloseHandler = () => {
    setAlert(undefined);
  };

  const getPrescriptions = useCallback((id) => {
    http.get({
      url: endpoint.getPrescriptionByOrderId + id,
      before: () => {
        setGettingPres(true);
      },
      successed: (data) => {
        setPrescriptions(data);
      },
      failed: (data, message) => {
        setAlert({ type: "warn", text: message });
      },
      always: () => {
        setGettingPres(false);
      },
      map: ({ Data: data }) => {
        return data.map((item) => ({ id: item.Id, image: item.IconPath }));
      },
    });
  }, []);

  const saveHandler = () => {
    getPrescriptions(orderId);
    setAttachedPrescriptionIsShown(false);
  };

  const attachedPrescriptionHandler = (e) => {
    e.stopPropagation();
    setAttachedPrescriptionIsShown(true);
  };

  const popupCloseHandler2 = () => {
    setAttachedPrescriptionIsShown(false);
  };

  const uploadSuccessHandler = () => {
    getPrescriptions(orderId);
    popupCloseHandler();
  };

  const prescriptionRemoveHandler = (id) => {
    setPrescriptions((prevState) => prevState.filter((p) => p.id !== id));
  };

  const getCurrentInfo = useCallback((productIds) => {
    http.post({
      url: endpoint.getCurrentInfo,
      payload: {
        productIds
      },
      before: () => {
        setIsFetching(true);
      },
      successed: (data) => {
        setProducts(prevState =>  prevState.map((p) => ({
          ...p,
          IsPrescriptionRequired: data.find(
            (d) => d.Id === p.ProductId
          )?.IsPrescriptionRequired || false
        })));
      },
      failed: (data, message) => {
        setAlert({ type: "warn", text: message });
      },
      always: () => {
        setIsFetching(false);
      }
    });
  }, []);

  const getOrderDetails = useCallback((id) => {
    http.get({
      url: endpoint.getOrder + id,
      before: () => {
        setIsGetting(true);
      },
      successed: (data) => {
        setOrder(data.Order);
        setProducts(data.Products);
        getCurrentInfo(data.Products.map((p) => p.ProductId));
      },
      failed: (data, message) => {
        setAlert({ type: "warn", text: message });
      },
      always: () => {
        setIsGetting(false);
      }
    })
  }, [getCurrentInfo]);

  useEffect(() => {
    getOrderDetails(orderId)
    getPrescriptions(orderId);
  }, [orderId, getPrescriptions, getOrderDetails]);

  let content;
  if (isGetting || isFetching || gettingPres) {
    content = <BlockLoader />;
  } else {
    content = (
      <Fragment>
        <div className="flex justify-end g-8 align-center mb-8">
          <button
            className="primary brick fill round-corner"
            onClick={uploadPrescriptionHandler}
            ref={btnRef}
          >
            Upload Prescription
          </button>
          <button
            className="primary brick fill round-corner"
            onClick={attachedPrescriptionHandler}
          >
            Attached Prescription
          </button>
          <button
            className="primary brick fill round-corner"
            onClick={printInvoice}
          >
            Print Invoice
          </button>
        </div>

        <div className="order-invoice" ref={invoiceRef}>
          <OrderInvoice
            orderNo={order.OrderNo}
            userName={authCtx.user.name}
            phone={authCtx.user.phone}
            orderDate={humanizeShortDateTime(order.CreatedAt || '')}
            today={humanizeShortDateTime(`/Date(${new Date().getTime()})/`)}
            products={products || []}
            subTotal={order.TotalAmount || 0}
            payable={order.PayableAmount || 0}
            couponDiscount={order.CouponDiscount}
            discount={order.Discount}
            couponCode={order.PromoCode}
            deliveryChange={order.ShippingCharge}
            address={{
              contactName: order.ComtactName,
              phone: order.ComtactPhone,
              email: order.ComtactEmail,
              text: order.ComtactAddress,
              upzila: order.Upazila,
              district: order.District,
              division: order.Province,
            }}
          />
        </div>
      </Fragment>
    );
  }

  return (
    <Fragment>
      <div className="relative">
        {order?.Status?.toLowerCase() !== "cancelled" &&
          order?.Status?.toLowerCase() !== "refunded" && (
            <Steps activeStep={order?.Status} marginBottom={"2rem"} />
          )}
        <Card className="mb-16 mx-4 relative">
          {prescriptions.length > 0 && (
            <Preview
              files={prescriptions}
              keyPath={"id"}
              filePath={"image"}
              onRemove={prescriptionRemoveHandler}
              url={endpoint.removeOrderPrescription}
              fileInput={btnRef}
              urlBuilder={(url) => {
                return window.BaseUrl + url;
              }}
            />
          )}
          {prescriptions.length === 0 && (
            <p className="t-bold t-center t-primary">
              No Prescription uploaded
            </p>
          )}
          {false && (
            <div className="center absolute w-full h-full left-top bg-white-o-6">
              <LoadingSpinner />
            </div>
          )}
        </Card>
        {content}
      </div>
      {formModalIsShown && (
        <Popup title="Upload Precription" onClose={popupCloseHandler}>
          <PrescriptionFormModal
            orderId={orderId}
            orderNo={order.OrderNo}
            onSuccess={uploadSuccessHandler}
          />
        </Popup>
      )}
      {alert && (
        <Alert
          type={alert.type}
          text={alert.text}
          onClose={alertCloseHandler}
          fallback={alert.fallback}
        />
      )}
      {attachedPrescriptionIsShown && (
        <Popup title="Attach Precription" onClose={popupCloseHandler2}>
          <AttachedPrescription onSave={saveHandler} orderId={orderId} />
        </Popup>
      )}
    </Fragment>
  );
};

export default OrderDetails;
