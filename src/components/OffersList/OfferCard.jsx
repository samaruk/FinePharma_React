import classes from './OfferCard.module.css';

const OfferCard = ({image, title, text}) => {
    return (
        <div className={classes['offer-card']}>
            <div className={classes.img}>
                <img src={image} alt="" />
            </div>
            <div>
                <h2>{title}</h2>
                <p>{text}</p>
            </div>
        </div>
    )
}

export default OfferCard;