import './Footer.css';
import FooterPerks from './FooterPerks/FooterPerks';

const Footer = () => {
    return (
        <footer className='footer'>
            <div className='container'>
                <FooterPerks />
            </div>
        </footer>
    );
}

export default Footer;