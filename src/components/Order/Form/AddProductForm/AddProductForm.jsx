import "./AddProductForm.css";
import SearchBox from "../../../utilities/SearchBox/SearchBox";
import FormSearchResults from "../FormSearchResult/FormSearchResults";
import InputControl from "../../../utilities/InputControl/InputControl";
import { getProducts } from "../../../../services/AppService";
import { useContext, useRef, useState } from "react";
import { useOutsideAlerter } from "../../../../hooks/useOutsideClickHandler";
import SearchContext from "../../../../store/search-context";
import { productArrayToObj } from "../../../../helpers/utilies";

const AddProductForm = ({ onAddHandler }) => {
  const searchRef = useRef(null);
  const searchCtx = useContext(SearchContext);
  const [selectedProduct, setSelectedProduct] = useState({ quantity: 0 });
  const [quantityIsValid, setQuanityIsValid] = useState(true);

  useOutsideAlerter(searchRef, () => {
    searchCtx.hide();
  });

  const filter = (text) => {
    if (!text) return [];
    return getProducts(text);
  };

  const selectProduct = (product) => {
    setSelectedProduct((prevState) => ({
      ...productArrayToObj(product),
      quantity: prevState.quantity,
    }));
  };

  const onSelectHandler = (product) => {
    return product[1];
  };

  const onQuanityChangeHandler = ({ target }) => {
    setSelectedProduct((prevState) => ({
      ...prevState,
      quantity: target.value,
    }));
  };

  const removeZero = ({ target }) => {
    if (+target.value === 0) {
      target.value = "";
    }
  };

  const select = () => {
    if (!selectedProduct.id) {
      alert("Search and select product");
      return false;
    }

    if (+selectedProduct.quantity === 0) {
      setQuanityIsValid(false);
      return false;
    }

    onAddHandler({
      ...selectedProduct,
      amount: selectedProduct.quantity * selectedProduct.price,
    });
    setSelectedProduct({ ...selectedProduct, quantity: 0 });
  };

  return (
    <div className="add-product-form my-16">
      <div className="grid align-end">
        <div className="form__control search-box-parent mb-12" ref={searchRef}>
          <label htmlFor="product">Trade Name or Generic Name</label>
          <SearchBox
            filter={filter}
            queryUrl={""}
            ResultTemplate={FormSearchResults}
            placeholderText={"Trade | Generic Name"}
            handleClick={selectProduct}
            valueTextBuilder={onSelectHandler}
          />
        </div>
        <div className="form__control">
          <InputControl
            name={"qunatity"}
            label={"Qunatity in Pcs"}
            type="number"
            error={!quantityIsValid ? "Please enter quantity" : ""}
            onChange={onQuanityChangeHandler}
            value={selectedProduct.quantity}
            onFocus={removeZero}
          />
        </div>
        <div className="form__control">
          <InputControl
            name={"price"}
            label={"Price (Tk)"}
            error={""}
            disabled
            readOnly
            value={selectedProduct.price}
          />
        </div>
        <button
          className="brick fill primary t-16 t-bold w-full round-corner mb-12"
          onClick={select}
        >
          Add Product
        </button>
      </div>
    </div>
  );
};

export default AddProductForm;
