import Path from "../components/Path/Path";
import { getProductsByCategory, getCategory } from "../services/AppService";
import ProductCard from "../components/ProductCard/ProductCard";
import { useParams } from "react-router-dom";
import Page from "../Page/Page";

const CategoryProducts = () => {
  const { categoryId } = useParams();
  const categoryProducts = getProductsByCategory(categoryId);
  const category = getCategory(categoryId);

  const PATH = {
    title: category[1],
    address: `Home > ${category[1]}`,
  };

  return (
    <Page>
      <Path path={PATH}></Path>
      <section className="products">
        <div className="container">
          <div className="category__product-grid">
            {categoryProducts[2].map((product) => (
              <ProductCard item={product} key={product.Id} />
            ))}
          </div>
        </div>
      </section>
    </Page>
  );
};

export default CategoryProducts;
