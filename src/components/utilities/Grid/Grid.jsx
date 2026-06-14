import classes from './Grid.module.css';

const Grid = ({items = [], className}) => {
    return (
        <div className={`${classes.grid} ${className}`}>
            <div className={classes['grid__header']}>
                <div className={classes['grid__cell']}>Name</div>
                <div className={classes['grid__cell']}>Strength</div>
                <div className={classes['grid__cell']}>Quantity</div>
            </div>
            <div className={classes['grid__body']}>
                {items.map(item => (
                    <div className={classes['grid__row']}>
                        <div className={classes['grid__cell']}>{item.Name}</div>
                        <div className={classes['grid__cell']}>{item.Strength}</div>
                        <div className={classes['grid__cell']}>{item.Quantity}</div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Grid;