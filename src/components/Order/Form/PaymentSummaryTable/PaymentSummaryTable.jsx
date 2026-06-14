import './PaymentSummaryTable.css';

const PaymentSummaryTable = ({amount, deliveryCharge}) => {
  return (
    <div className='payment-summary'>
      <div className='grid b'>
        <div className='t-bold t-14 py-8 px-4'>Amout (TAX Incl.)</div>
        <div className='t-14 py-8 px-4'>{amount}</div>
      </div>
      <div className='grid b'>
        <div className='t-bold t-14 py-8 px-4'>Delivery Charge</div>
        <div className='t-14 py-8 px-4'>{deliveryCharge}</div>
      </div>
      <div className='grid b'>
        <div className='t-bold t-14 py-8 px-4'>Total Amount</div>
        <div className='t-bold t-14 py-8 px-4'>{amount + deliveryCharge}</div>
      </div>
    </div>
  );
};

export default PaymentSummaryTable;
