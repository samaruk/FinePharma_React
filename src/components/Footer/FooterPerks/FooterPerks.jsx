import freeDelivery from '../../../icons/free-delivery.svg';
import support from '../../../icons/f-support.svg';
import card from '../../../icons/credit-card.svg';
import pilot from '../../../icons/pilot.svg';

const FooterPerks = () => {
    return (
        <div className="footer__features">
            <div className="footer__features--feature">
                <div className="footer__features--feature__icon">
                    <img src={freeDelivery} alt="" />
                </div>
                <div className="footer__features--feature__text">
                    <h3>Free Shipping.</h3>
                    <p className='t-bold'>Order 999TK inside Dhaka</p>
                </div>
            </div>
            <div className="footer__features--feature">
              <div className="footer__features--feature__icon">
                  <img src={support} alt="" />
              </div>
              <div className="footer__features--feature__text">
                  <h3>Quick Support.</h3>
                  <p className='t-bold'>.</p>
              </div>
          </div>
          <div className="footer__features--feature">
              <div className="footer__features--feature__icon">
                  <img src={card} alt="" />
              </div>
              <div className="footer__features--feature__text">
                  <h3>Online Payment..</h3>
                  <p className='t-bold'>Any kinds of online payment.</p>
              </div>
          </div>
          <div className="footer__features--feature">
              <div className="footer__features--feature__icon">
                  <img src={pilot} alt="" />
              </div>
              <div className="footer__features--feature__text">
                  <h3>Fast Delivery.</h3>
                  <p className='t-bold'>Many desktop page now.</p>
              </div>
          </div>
          </div>
    );
}

export default FooterPerks;