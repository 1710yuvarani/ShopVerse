import { useParams } from "react-router-dom";
import products from "../Data/products";
import ProductCard from "../Components/ProductCard";
import EmptyState from "../Components/EmptyState";
import NoProducts from "../assets/EmptyDisplay/NoProducts.png"


function CategoryProducts() {
    const { categoryName } = useParams();

    const filteredProducts = products.filter((product) => product.category === categoryName)

    console.log(filteredProducts)
    return (

        <div className={ filteredProducts.length === 0 ? "container my-4" : "product-container row g-3 mx-2 pt-4"}>

            {filteredProducts.length === 0 ? (
            <div>    
                <EmptyState
                    image={NoProducts}
                    title="No products Available!"
                    description="Here are currently no products available in this category..."
                    buttonText="Continue Shopping"
                    link="/"
                />
            </div>    
                ) : (

                filteredProducts.map((product) => (
                    <div key={product.id} className="product-item col-6 col-md-4 col-lg-2 ">
                        <ProductCard product={product} />
                    </div>
                ))
            )}







        </div>
    )
}
export default CategoryProducts;