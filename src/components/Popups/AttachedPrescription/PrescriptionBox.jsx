import { useState } from "react";

const PrescriptionBox = ({ imgSrc, id, onChange, checked }) => {
  const [isChecked, setIsChecked] = useState(checked);

  const changeHandler = () => {
    setIsChecked((prevState) => !prevState);

    onChange(id);
  };

  return (
    <div className="bg-gray rounded-corner relative w-100 h-100 p-4">
      <img src={imgSrc} alt="" className="w-full"/>
      <input
        type="checkbox"
        onChange={changeHandler}
        checked={isChecked}
        className="absolute right-top"
      />
    </div>
  );
};

export default PrescriptionBox;
