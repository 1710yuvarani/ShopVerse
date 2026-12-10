import { useContext } from "react";
import { WishlistContext } from "../Context/WishlistContext";
import ProductCard from "../Components/ProductCard";
import EmptyState from "../Components/EmptyState";
import EmptyWishlist from "../assets/EmptyDisplay/EmptyWishlist.png"


function Wishlist() {

  const { wishlist } = useContext(WishlistContext);

  return (
    <div className={wishlist.length === 0 ? "container my-4" : "container-fluid my-4"}>

      {wishlist.length === 0 ? (
        <EmptyState
          image={EmptyWishlist}
          title="Your wishlist is empty!"
          description="Save your favourite products here and shop them anytime."
          buttonText="Explore Products"
          link="/"
        />

      ) : (
        <div className="row g-3 mx-2">
          {wishlist.map((item) => (
            <div key={item.id} className="col-6 col-md-4 col-lg-2" >
              <ProductCard product={item} />
            </div>
          ))}
        </div>
      )}
    </div>
  )

}
export default Wishlist;