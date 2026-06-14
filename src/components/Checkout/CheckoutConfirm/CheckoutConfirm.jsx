import { useContext } from 'react';
import { useHistory } from 'react-router';
import CartContext from '../../../store/cart-context';
import CheckoutContext from '../../../store/checkout-context';
import Hightlight from '../../utilities/Hightlight/Hightlight';
import classes from './CheckoutConfirm.module.css';

const CheckoutConfirm = ({orderNo, phoneNumber, orderId, cashback}) => {
    const cartCtx = useContext(CartContext);
    const checkoutCtx = useContext(CheckoutContext);
    const history = useHistory();

    const gotoOrder = () => {
        cartCtx.clearCart();
        checkoutCtx.resetCheckout();
        history.replace(`/profile/order/details/${orderId}`);
    }
    
    return (
        <div className={classes['order-confirm']}>
            <h1 className='t-20 t-bold t-center mb-8 t-primary'>Your order has been placed</h1>
            <h1 className='t-20 t-bold t-center mb-16 t-primary'>Your order number is "#{orderNo}"</h1>
            <h2 className='t-18 t-bold t-center mb-16 t-secondary'>We'll call your number {phoneNumber} to reconfirm</h2>
            {cashback > 0 && <Hightlight type='info' className='mb-16'>
                <p className='t-center'>You will receive {cashback}TK cashback in your fine wallet, after payment</p>
            </Hightlight>}
            <div className='flex justify-end'>
                <button className="brick primary fill round-corner" onClick={gotoOrder}>View Order</button>
            </div>
        </div>
    )
}

export default CheckoutConfirm;