import "./PrescriptionCard.css";
import Card from "../../utilities/Card/Card";
import { imgUrl } from "../../../services/ImgService";

const PrescriptionCard = ({ prescription, onSelect, onRemove, selected }) => {
  const selectHandler = () => {
    onSelect(prescription);
  };

  const downloadHandler = () => {
    window.open(imgUrl(prescription.FilePath), '_blank');
  }

  return (
    <Card className="prescription-card flex column justify-between align-center round-corner p-16">
      <div className="img mb-8">
        <img src={imgUrl(prescription.FilePath)} alt="" className="w-max" />
      </div>
      <div className="mb-12">
        <p className="t-14">{prescription.Description}</p>
      </div>
      <div className="flex justify-end align-center gc-4 w-full">
        <button
          className={`b-primary t-bold t-primary hover-t-white hover-bg-primary pointer px-4 py-4`}
          onClick={downloadHandler}
        >
          Download
        </button>
        <button
          className={`b-primary t-bold t-primary hover-t-white hover-bg-primary pointer px-4 py-4 ${
            selected ? "bg-primary t-white" : "bg-white t-primary"
          }`}
          onClick={selectHandler}
        >
          {selected ? "Unselect" : "Select"}
        </button>
        <button
          className="b-secondary t-bold t-secondary hover-t-white hover-bg-secondary bg-white pointer px-4 py-4"
          onClick={onRemove.bind(null, prescription)}
        >
          Remove
        </button>
      </div>
    </Card>
  );
};

export default PrescriptionCard;
