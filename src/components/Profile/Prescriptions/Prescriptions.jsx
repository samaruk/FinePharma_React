import PrescriptionForm from "../PrescriptionForm/PrescriptionForm";
import PrescriptionCard from "../PrescriptionCard/PrescriptionCard";
import "./Prescriptions.css";
import { Fragment, useState, useCallback, useEffect } from "react";
import Popup from "../../utilities/Popup/Popup";
import PrescriptionSaved from "../../Popups/PrescriptionSaved/PrescriptionSaved";
import Hightlight from "../../utilities/Hightlight/Hightlight";
import { useHistory } from "react-router";
import { http } from "../../../services/httpService";
import { endpoint } from "../../../lib/endpoints";
import Alert from "../../utilities/Alert/Alert";
import {isExist} from '../../../helpers/utilies';
import useGoTop from "../../../hooks/use-go-top";

const Prescriptions = () => {
  const history = useHistory();
  const [isPopupVisible, setIsPopupVisible] = useState(false);
  const [prescriptions, setPrescriptions] = useState([]);
  const [isGetting, setIsGetting] = useState(false);
  const [alert, setAlert] = useState(undefined);
  const [selected, setSelected] = useState([]);
  const [goTop] = useGoTop();
  

  const submitHandler = () => {
    setIsPopupVisible(true);
    setSelected([]);
    getPrescriptions();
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

  const getPrescriptions = useCallback(() => {
    http.get({
      url: endpoint.getPrescriptions,
      before: () => {
        setIsGetting(true);
      },
      successed: (data) => {
        setPrescriptions(data);
      },
      failed: (data, message) => {
        setAlert({ type: "warn", text: message });
      },
      always: () => {
        setIsGetting(false);
      },
    });
  }, []);

  useEffect(()=>{
    getPrescriptions();
  }, [getPrescriptions]);

  const alertCloseHandler = () => {
    setAlert(undefined);
  };

  const selectHandler = (p) => {
    const existing = selected.find(pres => pres.id === p.Id);
    if(existing){
      setSelected(prevState => prevState.filter(pres => pres.id !== p.Id));
    } else {
      setSelected(prevState => [...prevState, {image: p.IconPath, id: p.Id}]);
    }

    goTop({topOffset: 120});
  }

  const removeHandler = (p) => {
    const index = prescriptions.findIndex(pres => pres.Id === p.Id);

    http.post({
      url: endpoint.removePrescription + p.Id,
      before: () => {
        setPrescriptions(prevState => prevState.filter(pres => pres.Id !== p.Id));
      },
      successed: (data) => {
        
      },
      failed: (data, message) => {
        setPrescriptions(prevState => prevState.splice(index, 0, p));
        setAlert({
          type: "warn",
          text: message || "Failed to remove. Try again.",
        });
      },
      always: () => {
        
      },
    });
  }

  const removeSeletedPres = (id) => {
    setSelected(prevState => prevState.filter(pres => pres.id !== id));
  }

  return (
    <Fragment>
      <div>
        <Hightlight type="default" className="mb-16">
          <p className="t-18 t-bold t-primary mb-8">
            কেন প্রেসক্রিপশনের ছবি আপলোড করবেন?
          </p>
          <ul>
            <li className="t-16 t-black mb-8 line-height ml-16">
              ফাইন ফার্মায় লগইন করে যেকোন সময় খুঁজে পাবেন আপনার ডিজিটাল
              প্রেসক্রিপশন।
            </li>
            <li className="t-16 t-black mb-8 line-height ml-16">
              আপনি প্রেসক্রিপশন বুজতে না পারলেও কোন সমস্যা নেই, আমাদের 'A' গ্রেড
              ফার্মাসিস্ট প্রেস্ক্রিপশন দেখে ঔষধ অর্ডারে আপনাকে সহযোগিতা করবে।
            </li>
            <li className="t-16 t-black mb-8 line-height ml-16">
              বাংলাদেশ সরকারের নিয়ম অনুসারে, কিছু মেডিসিন অর্ডার করার জন্য
              প্রেসক্রিপশন থাকা বাধ্যতামূলক।
            </li>
          </ul>
        </Hightlight>

        <PrescriptionForm onSubmit={submitHandler} prescriptions={selected} onPresRemove={removeSeletedPres}/>

        <div className="label brick info mb-16">
          <p className="t-14 t-center">
            {prescriptions.length > 0
              ? `${prescriptions.length} Prescription
            ${prescriptions.length > 1 ? "s" : ""} Found!`
              : "No Prescription Uploaded Yet!"}
          </p>
        </div>
        {isGetting && <h2>Getting Precriptions...</h2>}
        {prescriptions.length > 0 && (
          <div>
            <div className="prescription-grid">
              {prescriptions.map((prescription) => (
                <PrescriptionCard
                  selected={isExist(selected, prescription.Id, 'id')}
                  prescription={prescription}
                  key={prescription.id}
                  onSelect={selectHandler}
                  onRemove={removeHandler}
                />
              ))}
            </div>
          </div>
        )}
      </div>
      {isPopupVisible && (
        <Popup title="Prescription Saved" onClose={popupCloseHandler}>
          <PrescriptionSaved onOk={okHandler} onViewOrder={viewOrderHandler} />
        </Popup>
      )}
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

export default Prescriptions;
