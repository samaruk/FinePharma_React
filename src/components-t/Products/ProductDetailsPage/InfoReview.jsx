import { useState } from "react";
import  Informationtab  from "./ProductInfo/Informationtab";
import PostReview from "./Reviews/PostReview";
const InfoReview=()=>{
    const [tabModel, setInformationOpened] = useState({Info:true,Review:false});
    const toggleInformation=()=>{
        tabModel.Info=!tabModel.Info;
        setInformationOpened({Info:tabModel.Info});
    }
    const toggleReview=()=>{
        tabModel.Review=!tabModel.Review;
        setInformationOpened({Review:tabModel.Review});
    }

    return (
        <div class="description p-16 b-1-primary round-corner">
        <div class="tabs brick">
          <div class="tabs__buttons">
              <div class="tabs__button" onClick={toggleInformation}>Information</div>
              <div class="tabs__button" onClick={toggleReview}>Review</div>
          </div>
          <div class="tabs__contents">
            <div>
                {(tabModel.Info)?
                  <Informationtab />:''
              }
                    {(tabModel.Review)?
                  <PostReview />:''
              }
            </div>
          </div>
        </div>
        </div>
    );
}
export default InfoReview;