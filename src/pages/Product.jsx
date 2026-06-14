import { useParams } from "react-router-dom";
import ProductImage from "../components/Product/ProductImage/ProductImage";
import ProductDetails from "../components/Product/ProductDetails/ProductDetails";
import RelatedProduct from "../components/Product/RelatedProducts/RelatedProducts";
import ProductInformation from "../components/Product/ProductInformation/ProductInformation";
import ProductReview from "../components/Product/ProductReview/ProductReview";
import Tabs from "../components/utilities/Tabs/Tabs";
import { Fragment, useCallback, useContext, useEffect, useState } from "react";
import { productImg, imgType } from "../services/ImgService";
import Page from "../Page/Page";
import { http } from "../services/httpService";
import LoadingSpinner from "../components/utilities/LoadingSpinner/LoadingSpinner";
import CartContext from "../store/cart-context";
import { endpoint } from "../lib/endpoints";
import Alert from "../components/utilities/Alert/Alert";

const Product = () => {
  const { productId } = useParams();
  const [isGetting, setIsGetting] = useState(false);
  const [product, setProduct] = useState(false);
  const [alert, setAlert] = useState(undefined);
  const cartCtx = useContext(CartContext);

  const getProduct = useCallback((id) => {
    http.get({
      url: endpoint.getProduct + id,
      before: () => {
        setIsGetting(true);
      },
      successed: (data) => {
        setProduct(data);
      },
      failed: (data, message) => {
        setAlert({ type: "warn", text: message });
      },
      always: () => {
        setIsGetting(false);
      },
      map: (data) => {
        const details = JSON.parse(data.Details);

        const introduction = details?.Introduction;
        const benefits = details?.Benefits ? details?.Benefits[0] : undefined;
        const sideEffects = details?.SideEffects
          ? details?.SideEffects[0]
          : undefined;
        const howToUse = details?.HowToUse ? details?.HowToUse[0] : undefined;
        const howItWorks = details?.HowItWorks
          ? details?.HowItWorks[0]
          : undefined;
        const saftyAdvice = details?.Warnings;
        const whatIf = details?.MissedDose;
        const quickTips = details?.Advice ? details?.Advice[0] : undefined;
        const faqs = details?.FAQs ? details?.FAQs[0] : undefined;
        const disclaimer = details?.Disclaimer;
        const usage = details?.Uses ? details?.Uses[0] : undefined;

        return {
          name: data.Name,
          genericName: data.GenericName,
          strength: data.Strength,
          unitSalePrice: data.UnitSalePrice,
          discount: data.Discount,
          isPrescriptionRequired: data.IsPrescriptionRequired,
          imagePath: data.ImagePath,
          imageType: data.ImageType,
          category: data.Category,
          supplier: data.Suplier,
          isOutOfStock: data.IsOutOfStock,
          introduction,
          benefits,
          sideEffects,
          howToUse,
          howItWorks,
          saftyAdvice,
          whatIf,
          quickTips,
          faqs,
          disclaimer,
          usage,
        };
      },
    });
  }, []);

  useEffect(() => {
    getProduct(productId);
  }, [productId, getProduct]);

  const addToCartHandler = (quantity) => {
    cartCtx.addProduct({
      id: productId,
      name: product.name,
      genericName: product.genericName,
      strength: product.strength,
      price: product.unitSalePrice,
      discount: product.discount,
      MRP: product.unitSalePrice - product.discount,
      imgName: product.imagePath,
      imgTypeCode: product.imageType,
      suplier: product.supplier,
      quantity: quantity,
      category: product.category,
      isPrescriptionRequired: product.isPrescriptionRequired
    });
  };

  const alertCloseHandler = () => {
    setAlert(undefined);
  };

  const loader = (
    <div className="loader-wrappper">
      <LoadingSpinner />
    </div>
  );

  return (
    <Fragment>
      <Page className="relative h-100p">
        {product?.name ? (
          <section class="product container">
            <ProductImage
              picture={productImg(
                product.imagePath,
                product.imageType,
                imgType.sm
              )}
            />
            <ProductDetails
              id={productId}
              name={product.name}
              genericName={product.genericName}
              strength={product.strength}
              company={product.supplier}
              usage={product.usage}
              reviewCount={"reviewCount"}
              price={product.unitSalePrice}
              discount={product.discount}
              isPresciptionRequired={product.isPrescriptionRequired}
              onAddToCart={addToCartHandler}
              isOutOfStock={product.isOutOfStock}
            />
            <div class="suggestions round-corner">
              <RelatedProduct id={productId} />
            </div>
            <div class="description round-corner">
              <Tabs labels={["Information", "Review"]} stackpoint={500}>
                <ProductInformation
                  introduction={product.introduction}
                  benefits={product.benefits}
                  sideEffects={product.sideEffects}
                  howToUse={product.howToUse}
                  howItWorks={product.howItWorks}
                  saftyAdvice={product.saftyAdvice}
                  whatIf={product.whatIf}
                  quickTips={product.quickTips}
                  faqs={product.faqs}
                  disclaimer={product.disclaimer}
                />
                <ProductReview productId={productId} />
              </Tabs>
            </div>
          </section>
        ) : (
          <h2 className="mt-16 t-center t-bold t-secondary">
            Product Details Not Available!
          </h2>
        )}
        {isGetting && loader}
      </Page>
      {alert && (
        <Alert
          type={alert.type}
          text={alert.text}
          onClose={alertCloseHandler}
          fallback={alert.fallback}
        />
      )}
    </Fragment>
  );
};

export default Product;
