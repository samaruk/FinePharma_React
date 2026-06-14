import { baseUrl } from "./ImgService";

const getProduct = async (id, func) => {
  const res = await fetch(baseUrl+`/ProductArea/Product/DetailData/`+id, {});
  if (res.status === 200) {
    const data = await res.json();
    func( data.Data);
  } else {
    throw new Error('Unable to fetch data');
  }
}

export {
    getProduct,
}