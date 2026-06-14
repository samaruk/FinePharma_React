import { useCallback, useReducer } from "react";
import AddressContext from "./address-context";
import { addressTypes } from "../services/data-service";

const initialState = {
  addresses: [],
  slotName: "",
  address: {},
};

const reducer = (state, action) => {
  if (action.type === "STORE_ADDRESS") {
    let updateSlotName = state.slotName;
    let address = {};
    const addresses = action.addresses;

    addresses.push(
      action.addresses.find((a) => a.Type === addressTypes.home) || {
        Type: addressTypes.home,
      }
    );
    addresses.push(
      action.addresses.find((a) => a.Type === addressTypes.office) || {
        Type: addressTypes.office,
      }
    );
    addresses.push(
      action.addresses.find((a) => a.Type === addressTypes.homeTown) || {
        Type: addressTypes.homeTown,
      }
    );

    if(updateSlotName){
      address = addresses.find((ad) => ad.Type === updateSlotName) || {
        Type: addressTypes.home,
      };
      updateSlotName = address.Type || "";

      return {
        ...state,
        addresses,
        address,
        slotName: updateSlotName,
      };
    }

    if (!updateSlotName) {
      addresses.forEach((ad) => {
        if (ad.IsDefault) {
          address = ad;
          updateSlotName = ad.Type;
        }
      });
    }

    if(updateSlotName){
      return {
        ...state,
        addresses,
        address,
        slotName: updateSlotName,
      };
    }

    return {
      ...state,
      addresses,
      address: addresses.find((ad) => ad.Type === addressTypes.home),
      slotName: addressTypes.home,
    };
  }

  if (action.type === "UPDATE_SLOT_NAME") {
    const address =
      state.addresses.find((ad) => ad.Type === action.slotName) || {};

    return {
      ...state,
      slotName: action.slotName,
      address,
    };
  }

  if (action.type === "UPDATE_PRIMARY") {
    const address = state.address;

    return {
      ...state,
      address: { ...address, IsDefault: action.isPrimary },
    };
  }
};

const AddressContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const store = useCallback((addresses) => {
    dispatch({ type: "STORE_ADDRESS", addresses });
  }, []);

  const updateSlotName = (slotName) => {
    dispatch({ type: "UPDATE_SLOT_NAME", slotName });
  };

  const updatePrimary = (isPrimary) => {
    dispatch({ type: "UPDATE_PRIMARY", isPrimary });
  };

  const addressContext = {
    addresses: state.addresses,
    storeAddresses: store,
    slotName: state.slotName,
    updateSlotName: updateSlotName,
    address: state.address,
    updatePrimary,
  };

  return (
    <AddressContext.Provider value={addressContext}>
      {children}
    </AddressContext.Provider>
  );
};

export default AddressContextProvider;
