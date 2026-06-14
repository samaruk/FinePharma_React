import Card from '../../Card/Card';
import classes from './Overlay.module.css';

const Modal = ({children}) => {
    return (
        <Card className={classes.overlay}>
            <div className={classes.content}>{children}</div>
        </Card>
    )
}

export default Modal;