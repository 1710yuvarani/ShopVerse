import ProductCard from "./ProductCard";
import products from "../Data/products";

function Deals(){

    return(
        <div className="product-container row g-3 mx-2">
            {products.map((Deals) => (
                <div key={Deals.id} className="product-item col-6 col-md-4 col-lg-2">
                    <ProductCard product={Deals} />
                </div>
            ))}

        </div>
    )
}
export default Deals;

