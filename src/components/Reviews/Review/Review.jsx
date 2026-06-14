import { humanizeFullDate } from "../../../helpers/utilies";
import Card from "../../utilities/Card/Card";

const Review = ({ review }) => {
  return (
    <Card className={`p-16 mb-16`}>
      <div className='flex justify-between mb-8'>
        <p className='t-14 t-bold'>{review.Customer || "Customer"}</p>
        <p className='t-14'>{humanizeFullDate(review.CreatedAt)}</p>
      </div>
      <p className='t-16'>{review.Content}</p>
      
    </Card>
  );
};

export default Review;
