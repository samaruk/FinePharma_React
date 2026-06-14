import { useState } from "react";
import InputControl from "../../../utilities/InputControl/InputControl";
import classes from "./RequestProductForm.module.css";
import { v4 as uuidv4 } from 'uuid';

const isNotEmpty = (v) => {
  return v.trim().length > 0;
}

const RequestProductForm = ({onAddProduct}) => {
  const [name, setName] = useState('');
  const [nameTouched, setNameTouched] = useState(false);

  const [strength, setStrength] = useState('');

  const [quantity, setQuantity] = useState('');
  const [quantityTouched, setQuantityTouched] = useState(false);

  const nameIsValid = isNotEmpty(name);
  const nameInputIsInvalid = !nameIsValid && nameTouched;

  const quantityIsValid = quantity > 0;
  const quantityInputIsInvalid = !quantityIsValid && quantityTouched;

  let formIsValid = false;
  if(nameIsValid && quantityIsValid){
    formIsValid = true;
  }

  const nameChangeHandler = ({ target }) => {
    setName(target.value);
  };

  const strengthChangeHandler = ({ target }) => {
    setStrength(target.value);
  };

  const quantityChangeHandler = ({target}) => {
    setQuantity(target.value);
  }

  const nameBlurHandler = () => {
    setNameTouched(true);
  }

  const quantityBlurHandler = () => {
    setNameTouched(true);
  }

  const addProductHandler = ({target}) => {
    if(!nameIsValid){
      setNameTouched(true);
    }
    
    if(!quantityIsValid){
      setQuantityTouched(true);
    }
    

    if (!formIsValid) {
      return false;
    }

    onAddProduct({name, strength, quantity, id: uuidv4()});

    setNameTouched(false);
    setQuantityTouched(false);

    setName(''); 
    setQuantity('');
    setStrength('');

    formIsValid = false;
  }

  return (
    <div className={`${classes["request-product-form"]} mb-16`}>
      <div className="form__control">
        <InputControl
          name={"name"}
          label={"Name"}
          required
          className="brick"
          type="text"
          placeholder='Ex Napa Tablet'
          value={name}
          onChange={nameChangeHandler}
          onBlur={nameBlurHandler}
          error={nameInputIsInvalid && 'Name is required'}
        />
      </div>
      <div className="form__control">
        <InputControl
          name={"strength"}
          label={"Strength"}
          className="brick"
          type="text"
          placeholder='Ex 500mg'
          value={strength}
          onChange={strengthChangeHandler}
          error={''}
        />
      </div>
      <div className="form__control">
        <InputControl
          name={"quantity"}
          label={"Quantity"}
          required
          className="brick"
          type="number"
          placeholder='Quantity in pcs'
          value={quantity}
          onChange={quantityChangeHandler}
          onBlur={quantityBlurHandler}
          error={quantityInputIsInvalid && 'Enter quantity more than 0'}
        />
      </div>
      <button className='brick primary fill mb-12' onClick={addProductHandler}>Add Product</button>
    </div>
  );
};

export default RequestProductForm;
