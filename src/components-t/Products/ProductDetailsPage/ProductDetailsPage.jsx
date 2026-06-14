import React from 'react'
import InfoReview from './InfoReview';
import icons from '../../../icons/icons';

import { ReleatedProducts } from './ReleatedProducts'

export const ProductDetailsPage = ({product}) => {
  function increment(){
    let textValue=document.getElementById('qtyValue');
    textValue.value++;
  }

  function decrement(){
    let textValue=document.getElementById('qtyValue');
    if(textValue.value>1)
    textValue.value--;
  }
    return (
        <section class="product container" >
        <div class="img p-16 b-1-primary round-corner">
          <img src="/Content/assets/images/p (1).jpg" alt="" class="w-max" />
        </div>
        <div class="details p-16 b-1-primary round-corner">
          <h1 class="t-20 t-primary t-uppercase mb-16">{product.Nm} </h1>
          <h5 class="t-14 mb-8 t-gray">Generic Name: <span class="generic-name">{product.GN}</span></h5>
          <div class="fx-hor-start-ver-center gc-16 mb-16">
            <span class="t-primary">5 Reviews</span>  
            <button class="brick primary text round-corner">Add Review</button>
          </div>
          
          <hr />
          <div class="t-14 my-16">
            <h4 class="mb-12 t-uppercase t-bold t-14">Uses of {product.Nm}</h4>
              <ul class="t-14">
                <li class="mb-8 ml-12">Use as directed by the physician.</li>
    
              </ul>
          </div>
          <hr />
          <div class="fx-hor-start-ver-center gc-16 my-16">
            <div class="t-20 t-bold">{product.MRP} Tk</div>  
            {
             (product.Ds>0)?<div class="original t-12 t-line-thro t-danger">{product.Ds}</div>
             :''
            }
            {/* Need Calculation base on price */}
            {/* <span class="brick chips primary medium">23%</span> */}
      
          </div>
          <hr />
          <div class="actions fx-column g-16 my-16">
            <div class="fx-hor-start-ver-center g-8 mb-16">
              <div class="fx justify-center gc-4">
                <button onClick={increment} class="brick outline primary small">&#9650;</button>
                <input id="qtyValue" type="number" value="1" class="w-32r t-center" />
                <button onClick={decrement} class="brick outline primary small">&#9660;</button>
              </div>
            </div>
            <div class="fx-hor-start-ver-center g-8">
              <button  class="brick fill primary round-corner icon"><img src={icons.cart} alt="" class="w-max" />Add to Cart</button>
            </div>
          </div>
        </div>
        <ReleatedProducts></ReleatedProducts>
        <InfoReview></InfoReview>
        
      </section>
    )
}
