import React from 'react'
import ListofReviews from './ListofReviews'

const PostReview = () => {
    return (
      <div>
        <div class="tabs__content">
                  <div class="review-post align-stretch mb-16">
                    <input type="text" class="brick" placeholder="Write your opinion here..." required />
                    <button type="button" class="brick primary fill big t-uppercase">Post</button>
                  </div>
                  <ListofReviews></ListofReviews>
                </div>
      </div>
        
    )
}
export default PostReview;