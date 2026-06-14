import { Fragment } from 'react';
import ReactDOM from 'react-dom';
import Backdrop from './Backdrop/Backdrop';
import Overlay from './Overlay/Overlay';


const Dialog = ({children, onClose}) => {
    const portalEl = document.getElementById('dialog');
    return (
        <Fragment>
            {ReactDOM.createPortal(<Backdrop onClose={onClose}/>, portalEl)}
            {ReactDOM.createPortal(<Overlay>{children}</Overlay>, portalEl)}
        </Fragment>
    )
}

export default Dialog;