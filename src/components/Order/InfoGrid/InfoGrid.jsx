import { useHistory } from "react-router";
import Button from "../../utilities/Button/Button";
import "./InfoGrid.css";

const InfoGrid = () => {
  const history = useHistory();
  const gotoProductRequest = () => {
    history.push('/profile/request');
  }
  return (
    <div className="info-grid mb-16">
      <div className="card p-16 round-corner brick label primary flex column justify-between align-center">
        <p className="line-height t-bold t-20 t-center mb-16">
          You may request the products those are not available here
        </p>
        <Button
          text={"Request Product"}
          buttonClasses={["brick primary", "fill", "big"]}
          click={gotoProductRequest}
        />
      </div>
      <div className="card p-16 round-corner brick label primary flex column justify-between align-center">
        <p className="line-height t-bold t-20 t-center mb-16">
          Do not Know How to Order ? Watch Here
        </p>
        <Button
          text={"How to Order"}
          buttonClasses={["brick primary", "fill", "big"]}
        />
      </div>
    </div>
  );
};

export default InfoGrid;
