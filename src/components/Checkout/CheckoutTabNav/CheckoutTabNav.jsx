const CheckoutTabNav = ({firstBtnText, secondBtnText, onFirstBtnClick, onSecondBtnClick}) => {
  return (
    <div className="flex justify-between align-center wrap-reverse g-8 checkout-tab-nav extra">
      <button className="brick fill primary t-16 t-bold " onClick={onFirstBtnClick}>
        {firstBtnText}
      </button>
      <button className="brick fill primary t-16 t-bold" onClick={onSecondBtnClick}>
        {secondBtnText}
      </button>
    </div>
  );
};

export default CheckoutTabNav;
