import ProductCard from "../Components/ProductCard";
import products from "../Data/products";
import NoProducts from "../assets/EmptyDisplay/NoProducts.png";
import EmptyState from "../Components/EmptyState";


function Search(props) {

    const filterSearch = products.filter((filterProduct) => (
        filterProduct.name.toLocaleLowerCase().includes(props.search.trim().toLocaleLowerCase())
    ));

    if (props.search.trim() === "") {
        return null;
    }

    return (

        <div>

            <h5 className="m-2">Search Results for "{props.search}"</h5>
            <p className="m-2">{filterSearch.length} products found</p>

            {filterSearch.length === 0 ? (
            <div className={filterSearch.length === 0 ? "container my-4" : "container-fluid my-4"}>
                <EmptyState
                    image={NoProducts}
                    title="No products found!"
                    description="Try searching with a different keyword or explore our products..."
                    buttonText="Continue Shopping"
                    link="/"
                />
            </div> 
            ) : (

                <div className="row g-3 mx-2 my-2">

                    {filterSearch.map((filSearch) => (
                        <div key={filSearch.id} className="col-6 col-md-4 col-lg-2 " >
                            <ProductCard product={filSearch} />
                        </div>

                    ))}
                </div>
            )}


        </div>
    );
}
export default Search;