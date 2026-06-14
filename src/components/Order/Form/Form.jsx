import AddProductForm from "./AddProductForm/AddProductForm";
import OrderProductsTable from "../OrderProductsTable/OrderProductsTable";
import AddedProductSummaryForm from "./AddedProductSummaryForm/AddedProductSummaryForm";
import { SearchContextProvider } from "../../../store/search-context";
import { useContext, useEffect, useState } from "react";
import { sumAProperty } from "../../../helpers/utilies";
import OrderSubmission from "../../OrderSubmission/OrderSubmission";
import InputControl from "../../utilities/InputControl/InputControl";
import Card from "../../utilities/Card/Card";
import { useHistory } from "react-router";
import CartContext from "../../../store/cart-context";

const Form = () => {
  const cartCtx = useContext(CartContext);
  const [selectedProducts, setSelectedProducts] = useState(cartCtx.products);
  const [description, setDescription] = useState(cartCtx.orderPageRemarks);
  const [files, setFiles] = useState([]);
  const history = useHistory();

  const addProduct = (product) => {
    cartCtx.addProduct(product);
  };

  const removeProduct = (product) => {
    cartCtx.removeProduct(product);
  };

  const descriptionHandler = ({target}) => {
    setDescription(target.value);
  }

  const fileChangeHandler = ({target}) => {
    const inputFiles = []
    for(let i = 0; i < target.files.length; ++i){
      inputFiles.push(target.files[i]);
    }

    setFiles(prevState => [...prevState, ...inputFiles]);
    target.value = '';
  }

  const submitHandler = () => {
    cartCtx.storeFiles(files);
    cartCtx.storeOrderPageRemarks(description);
    history.push("/checkout");
  };

  const removeImgHandler = (index) => {
    setFiles(prevState => prevState.filter((file, i) => (i !== index)));
  }

  useEffect(() => {
    setSelectedProducts(cartCtx.products);
  }, [cartCtx.products]);

  return (
    <div className="order-form">
      <div className="brick label info t-16 t-bold t-center line-height">
        Note: Product availability & price will be confirmed over
        Phone/E-mail/WhatsApp. Delivery Charge within Dhaka City 80TK & outside
        Dhaka 120TK.
      </div>
      <div className="my-16">
        <SearchContextProvider>
          <AddProductForm onAddHandler={addProduct} />
        </SearchContextProvider>
      </div>
      <div className="my-16">
        <OrderProductsTable
          products={selectedProducts}
          onRemoveHanler={removeProduct}
        />
      </div>
      <div className="my-16">
        <AddedProductSummaryForm
          amount={sumAProperty(selectedProducts, "amount")}
          netAmount={sumAProperty(selectedProducts, "amount")}
          itemCount={selectedProducts.length}
          quantity={sumAProperty(selectedProducts, "quantity")}
        />
      </div>

      {files.length > 0 && <Card className='flex g-16 justify-start'>
        {files.map((file,i) => (
          <div className='preview-card w-100 mb-16' key={i}>
            <img src={URL.createObjectURL(file)} alt="" className='w-max'/>
            <span className='t-12 t-bold t-secondary pointer t-hover-underline' onClick={removeImgHandler.bind(null, i)}>
              Remove
            </span>
          </div>
        ))}
      </Card>}

      <div className="my-16">
        <div className="optional-fields align-end">
        <div className="form__control">
          <InputControl
            name={"presription-upload"}
            label={"Upload Prescription"}
            type="file"
            onChange={fileChangeHandler}
            multiple
          />
        </div>
          <div className="form__control h-100p">
            <div className="form__control--text-area h-100p">
              <label htmlFor="remarks">Remarks</label>
              <textarea
                name="remarks"
                id="remarks"
                rows="1"
                value={description}
                onChange={descriptionHandler}
              ></textarea>
            </div>
          </div>
        </div>
      </div>
      <OrderSubmission onSubmit={submitHandler} />
    </div>
  );
};

export default Form;
