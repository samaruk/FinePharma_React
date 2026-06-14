import offerDefaultIcon from "../../images/special.png";
import OfferCard from "./OfferCard";
import { http } from "../../services/httpService";
import { endpoint } from "../../lib/endpoints";
import { Fragment, useCallback, useEffect, useState } from "react";
import Alert from "../utilities/Alert/Alert";

const OffersList = () => {
  const [offers, setOffers] = useState([]);
  const [alert, setAlert] = useState(undefined);

  const getOffers = useCallback(() => {
    http.post({
      url: endpoint.getOffers,
      before: () => {},
      successed: (data) => {
        setOffers(data ?? []);
      },
      failed: (data, message) => {
        setAlert({ type: "warn", text: message });
      },
      always: () => {},
    });
  }, []);

  useEffect(() => {
    getOffers();
  }, [getOffers]);

  const alertCloseHandler = () => {
    setAlert(undefined);
  };

  return (
    <Fragment>
      <div className="offers">
        {offers.length > 0 && (
          <div className="container grid">
            {offers.map((offer) => (
              <OfferCard
                image={offer.Icon || offerDefaultIcon}
                title={offer.ContentHeader}
                text={offer.Content}
                key={offer.Id}
              />
            ))}
          </div>
        )}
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

export default OffersList;
