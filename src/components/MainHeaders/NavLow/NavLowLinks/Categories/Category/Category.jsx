import { NavLink } from 'react-router-dom';

const Category = ({ category }) => {
  const to = `/products/${category.id}`;

  return (
    <div className='categories__category'>
      <NavLink
        to={to}
        className='level-one'
        activeClassName='category--active'
      >
        {category.name}
      </NavLink>
    </div>
  );
}

export default Category;
