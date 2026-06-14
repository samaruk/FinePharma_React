import { useParams } from "react-router";
import Path from "../components/Path/Path";
import ProductCard from "../components/ProductCard/ProductCard";
import { of as type } from "../helpers/utilies";
import Page from "../Page/Page";
import { getProducts, getProductsByCategory } from "../services/AppService";

const PATH = {
  title: "PAGE TITLE",
  address: "Home > ",
};

const WISHLISTED_PRODUCTS = getProducts('n');

const Products = () => {
  const { id, of } = useParams(); // of = offers | search | category | wishlist
  let items = [];

  if (of === type.offers) {
    PATH.title = "SPECIAL OFFERS";
    PATH.address += "Offers";

    items[2] = WISHLISTED_PRODUCTS;
  } else if (of === type.category) {
    items = getProductsByCategory(id);
    
    PATH.title = `${items[1]}`;
    PATH.address = `Home > Category > ${items[1]}`;
  } else if(of === type.wishlist){
    PATH.title = "WHISHLIST";
    PATH.address += "Products > Wishlist";

    items[2] = WISHLISTED_PRODUCTS;
  }

  return (
    <Page>
      <Path path={PATH}></Path>
      <section className="products">
        <div className="container">
          <div className="category__product-grid">
            {items[2].map((item) => (
              <ProductCard item={item} />
            ))}
          </div>
        </div>
      </section>
    </Page>
  );
};

export default Products;
