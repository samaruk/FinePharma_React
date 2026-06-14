import downAngle from "../../../../icons/e-down-angle.svg";

const CategoryButton = () => {
  return (
    <div className='big-btn'>
      <div>Categories</div>
      <div id='category-toggle-btn-arrow'>
        <img src={downAngle} alt='Down arrow' />
      </div>
    </div>
  );
};

export default CategoryButton;
