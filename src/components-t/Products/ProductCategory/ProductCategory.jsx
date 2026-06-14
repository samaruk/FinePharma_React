import React from 'react'
import { ProductSlider } from './ProductSlider'
import appData from '../../DataSource/AppData'

const ProductCategory = () => {
    return (
        <section className="bg-products">
            {
            
            appData.DisplayCategories.map(data=>{

                return (<div className="product-row">
                <div className="product-row__item">
                    <div className="product-row__item__title">
                      <div className="product-row__item__title--text">
                        <a href="./products-by-category.html">{data.Nm}</a>
                      </div>
                      <div className="product-row__item__title__actions">
                        <button className="view-all">View All</button>
                      </div>
                      </div>
                      </div>
                      <ProductSlider data={data.Pt}></ProductSlider>
            </div>)

            })

            }
        
        </section>
    )
}
 export default ProductCategory;