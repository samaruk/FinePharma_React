const CheckoutPrescriptionCard = ({ file, onRemovePrescription }) => {
  const removePrescriptionHandler = () => {
    onRemovePrescription(file);
  };

  return (
    <div className="flex column justify-between bg-background p-4">
      <img src={URL.createObjectURL(file.file)} alt="" className="w-max" />
      <span
        className="t-bold t-secondary t-hover-underline pointer"
        onClick={removePrescriptionHandler}
      >
        Remove
      </span>
    </div>
  );
};

export default CheckoutPrescriptionCard;
