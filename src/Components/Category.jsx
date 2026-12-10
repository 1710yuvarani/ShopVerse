import Categories from "../Data/Categories";
import { Link } from "react-router-dom";


function Category() {


  return (
    <div className="category-container">
      {Categories.map((category) => (
        <div key={category.id} className="category-item">
          <Link to={`/category/${category.name}`}>
            <img src={category.image} alt={category.name} className="categories-img" />
            <h5>{category.name}</h5>
          </Link>
        </div>

      ))}
    </div>
  )

}
export default Category;