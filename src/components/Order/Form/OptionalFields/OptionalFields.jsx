import "./OptionalFields.css";

const OptionalFields = () => {
  return (
    <div className="optional-fields">
      <div className="grid align-end">
        <button className="brick fill primary round-corner w-full">
          Upload Prescription
        </button>
        {/* <div>
          <button className='brick fill warning round-corner w-full mb-8'>Set Your Location</button>
        </div> */}
        <div>
          <div className="form__control h-100p">
            <div className="form__control--text-area h-100p">
              <label htmlFor="remarks">Remarks</label>
              <textarea name="remarks" id="remarks" rows='1'></textarea>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OptionalFields;
