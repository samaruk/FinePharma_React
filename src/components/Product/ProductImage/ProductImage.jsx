const ProductImage = ({picture}) => {
  return (
    <div className="img p-16 b-1-primary round-corner">
      <img src={picture} alt="" className="w-full" />
    </div>
  );
};

export default ProductImage;
