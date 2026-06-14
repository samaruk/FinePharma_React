import { createContext } from "react";

const AddressContext = createContext({
    addresses: [],
    storeAddresses: (addresses) => {},
    slotName: '',
    updateSlotName: (slotName) => {},
    address: {},
    updatePrimary: (isPrimary) => {}
});

export default AddressContext;