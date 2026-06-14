import LoadingSpinner from "../utilities/LoadingSpinner/LoadingSpinner";
import classes from './BlockLoader.module.css';

const BlockLoader = ({className}) => {
    return (
        <div className={`${classes.block} ${className}`}>
            <LoadingSpinner />
        </div>
    )
}

export default BlockLoader;