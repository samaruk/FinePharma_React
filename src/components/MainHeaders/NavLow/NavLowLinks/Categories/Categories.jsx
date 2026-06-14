import Category from './Category/Category';

const CATEGORIES = [
  { id: 1, name: 'Covid 19 Special' },
  { id: 2, name: 'Baby Products' },
  { id: 3, name: "Women'Care" },
  { id: 4, name: 'Gaming Gear' },
];

const Categories = ({ isOpen}) => {

  return (
    <div className='category-list' id='category-list'>
      <div className='categories'>
        {isOpen &&
          CATEGORIES.map((category) => (
            <Category category={category} key={category.id} />
          ))}
      </div>
    </div>
  );
};

export default Categories;
