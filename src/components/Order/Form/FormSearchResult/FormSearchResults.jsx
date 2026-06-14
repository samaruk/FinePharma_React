import "./FormSearchResults.css";

const FormSearchResults = ({ products, handleClick, onSelect }) => {
  return (
    <div className="form-search-result block kill-anchore pointer">
      {products.map((product, i) => (
        <div className="card p-4" key={i} onClick={() => {handleClick(product); onSelect(product)}}>
          <p className="w-full t-limited t-bold t-12 mb-4">
            Name: {product[1]}
            :&nbsp; Generic name: {product[2]}
          </p>
          <p className="t-12 line-height">
            <span className="price t-bold t-primary">
              Price: {product[4]}Tk
            </span>
            , Strength: {product[3]} Type: {product[8]} Comapany: {product[9]}
          </p>
        </div>
      ))}
    </div>
  );
};

export default FormSearchResults;

// model
// "47e88a19-7f72-4b1b-9564-04dca277b6a5"
// 1: "NAPA"
// 2: "PARACETAMOL"
// 3: "500MG"
// 4: 8
// 5: 0
// 6: "47e88a19-7f72-4b1b-9564-04dca277b6a5suppositories 420x512.jpg"
// 7: 1
// 8: "Suppository"
// 9: "BEXIMCO PHARMACEUTICALS LTD"
// 10: 4
// 11: "e1324f4c-4445-45b3-8d89-b70378500fb1"
// 12: 2
