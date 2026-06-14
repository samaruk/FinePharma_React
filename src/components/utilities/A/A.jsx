import classes from './A.module.css';

const A = ({children, className, ...rest}) => {
    return <span {...rest} className={`${classes.a} ${className}`}>
        {children}
    </span>
}

export default A;