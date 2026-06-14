import LoadingSpinner from '../../utilities/LoadingSpinner/LoadingSpinner';
import Review from '../Review/Review';

const ReviewList = ({reviews, isLoading}) => {
    return (
        <div>
            {!isLoading && reviews.map((review, i) => 
                <Review review={review} key={i}/>
            )}
            {isLoading && <div className='py-16 flex justify-center'><LoadingSpinner /></div>}
        </div>
    )
}

export default ReviewList;