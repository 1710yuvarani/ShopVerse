import products from "../Data/products";
import ProductCard from "./ProductCard";

function BudgetDeals() {

    const budget = products.filter((deal) => (
        deal.price < 2000
    ));
    console.log(budget);
    return (
        <div className="mx-3 my-4">
            <h3 className="fw-bold mb-3"> Budget Deals </h3>

            <div className="row g-3">
                {budget.map((deal) => (
                    <div key={deal.id} className="col-6 col-md-4 col-lg-2">
                        <ProductCard product={deal} />
                    </div>
                ))}
            </div>
        </div>
    )
} export default BudgetDeals;