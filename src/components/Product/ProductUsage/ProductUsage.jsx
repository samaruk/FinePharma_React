const ProductUsage = ({productName, usage}) => {
  return (
    <>
      <div className="t-14 my-16">
        <h4 className="mb-12 t-uppercase t-bold t-14">
          Uses of {productName}
        </h4>
        <ul className="t-14">
          <li className="mb-8 ml-12">Use as directed by the physician.</li>
          <li className="mb-8 ml-12">
            Lorem ipsum, dolor sit amet consectetur adipisicing.
          </li>
          <li className="mb-8 ml-12">Lorem ipsum dolor sit amet.</li>
          <li className="mb-8 ml-12">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis,
            ducimus?
          </li>
          <li className="mb-8 ml-12">
            Lorem ipsum dolor sit amet consectetur.
          </li>
        </ul>
      </div>
      <hr />
    </>
  );
};

export default ProductUsage;
