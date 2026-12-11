import "../Styles/productCard.css";
import { FaRegHeart, FaShoppingCart, FaHeart } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { WishlistContext } from "../Context/WishlistContext";
import { CartContext } from "../Context/CartContext";
import { formatPrice } from "../Utils/formatPrice";

function ProductCard(props) {

  const { wishlist, setWishlist } = useContext(WishlistContext);

  const isWishlisted = wishlist.some((item) => (
    item.id === props.product.id
  ));

  function handleWishlist() {
    if (isWishlisted) {
      setWishlist(wishlist.filter((listitem) => (
        listitem.id !== props.product.id
      )))
    }
    else {
      setWishlist([...wishlist, props.product]);
    }
  }

  const {handleCart} = useContext(CartContext);


  return (
    <div className="card product-card h-100">

      <span className="product-discount">
        {props.product.discount}% OFF
      </span>

      {isWishlisted ? (
        <FaHeart className="wishlist-icon text-danger" onClick={handleWishlist} />
      ) : (
        <FaRegHeart className="wishlist-icon" onClick={handleWishlist} />

      )}

      <Link to={`/productDetails/${props.product.id}`}>
        <img src={props.product.image} alt={props.product.name}
          className="card-img-top" />
      </Link>

      <div className="card-body d-flex flex-column ">
        <p className="card-title fw-medium">{props.product.name}</p>
        <p className=" product-rating ">★ {props.product.rating}</p>

        <div className=" d-flex align-items-center gap-2 flex-wrap ">
          <p className="fw-bold mb-2"> ₹{formatPrice(props.product.price)} </p>
          <p className="text-decoration-line-through text-muted small mb-2"> ₹{formatPrice(props.product.originalprice)} </p>
        </div>

        <button className="btn btn-primary w-100 mt-auto" onClick={() => handleCart(props.product)} > <FaShoppingCart /> Add to Cart</button>

      </div>
    </div>
  );

}

export default ProductCard;