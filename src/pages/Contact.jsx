import office from "../icons/office.svg";
import shop from "../icons/shop.svg";
import phone from "../icons/phone.svg";
import mail from "../icons/mail.svg";
import Page from "../Page/Page";
import ContactForm from "../components/Contact/ContactForm/ContactForm";

const Contact = () => {
  return (
    <Page className="contact cssx">
      <div className="container center">
        <div className="card">
          <div className="p-24 flex align-start justify-center column">
            <h4 className="t-uppercase t-20w mb-16">Contact Us</h4>
            <p className="t-18 mb-18">
              Whatever you want to know, we will be there
            </p>

            <div className="flex align-center gc-16 mb-18">
              <div className="brick icon medium">
                <img src={phone} alt="" />
              </div>
              <p className="t-16 t-bold">+8801319719753</p>
            </div>
            <div className="flex align-center gc-16 mb-18">
              <div className="brick icon medium">
                <img src={mail} alt="" />
              </div>
              <p className="t-16 t-bold">finepharmaltd@gmail.com</p>
            </div>
            <div className="flex align-center gc-16 mb-18">
              <div className="brick icon medium">
                <img src={office} alt="" />
              </div>
              <p className="t-16 t-bold line-height">
                <strong>Corporate Office:</strong> Sultan Ahmed Plaza,<br />Suite No. 807(7th Floor) 32,
                <br /> Purana Paltan, Dhaka-1000 Bangladesh
              </p>
            </div>
            <div className="flex align-center gc-16">
              <div className="brick icon medium">
                <img src={shop} alt="" />
              </div>
              <p className="t-16 t-bold line-height">
              <strong>Shop</strong>: 111, Shahid Tajuddin Ahmed Sharani, Moughbazar, Dhaka
              </p>
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </Page>
  );
};

export default Contact;
