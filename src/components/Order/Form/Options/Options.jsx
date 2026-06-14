import "./Options.css";

const Options = ({ exportOptions, options }) => {
  const selectDeliveryPoint = ({ target }) => {
    exportOptions({
      isCashOnDelivery: options.isCashOnDelivery,
      isOutsideDhaka: JSON.parse(target.value),
    });
  };

  const selectPaymentOption = ({ target }) => {
    exportOptions({
      isCashOnDelivery: JSON.parse(target.value),
      isOutsideDhaka: options.isOutsideDhaka,
    });
  };

  return (
    <div className="delivery-options">
      <div className="brick label warning">
        <p className="t-14 t-bold t-center line-height">
          *** সকাল ১০ টা থেকে ৭ টার মধ্যে অর্ডার করলে ২৪ থেকে ৪৮ ঘন্টার মধ্যে
          ডেলিভারি। ***শুক্রবারে সকল ডেলিভারি কার্যক্রম বন্ধ থাকে।
        </p>
      </div>
      <div className="grid my-8" onChange={selectDeliveryPoint}>
        <div className="brick label default delivery-location t-bold t-black t-16">
          <div className="form-group">
            <label htmlFor="delivery-location-dhaka">Inside Dhaka</label>
            <input
              id="delivery-location-dhaka"
              name="delivery-location"
              className="form-control"
              type="radio"
              value={false}
            />
          </div>
        </div>
        <div className="brick label default delivery-location t-bold t-black t-16">
          <div className="form-group">
            <label htmlFor="delivery-location-non-dhaka">Outside Dhaka</label>
            <input
              id="delivery-location-non-dhaka"
              name="delivery-location"
              className="form-control"
              type="radio"
              value={true}
            />
          </div>
        </div>
      </div>
      <div className="brick label warning mt-16">
        <p className="t-14 t-bold t-center line-height">
          *** Please pay first for outside Dhaka delivery (ঢাকার বাইরে অর্ডারের
          ক্ষেত্রে ক্যাশ অন ডেলিভারি প্রযোজ্য নয়) *** Please pay the delivery
          charge first for inside Dhaka delivery (Cash on Delivery) (ঢাকার ভিতর
          ক্যাশ অন ডেলিভারি এর ক্ষেত্রে ডেলিভারি চার্জ আগে প্রদান করতে হবে)
        </p>
      </div>
      <div className="grid my-8" onChange={selectPaymentOption}>
        <div className="brick label default delivery-location t-bold t-black t-16">
          <div className="form-group">
            <label htmlFor="payment-option-cash">Cash On Delivery</label>
            <input
              id="payment-option-cash"
              name="payment-option"
              className="form-control"
              type="radio"
              value={true}
            />
          </div>
        </div>
        <div className="brick label default delivery-location t-bold t-black t-16">
          <div className="form-group">
            <label htmlFor="payment-option-online">Online Payment</label>
            <input
              id="payment-option-online"
              name="payment-option"
              className="form-control"
              type="radio"
              value={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Options;
