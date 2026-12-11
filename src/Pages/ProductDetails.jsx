import { useParams } from "react-router-dom";
import products from "../Data/products";
import "../Styles/productDetails.css";
import ProductCard from "../Components/ProductCard";
import { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import { useNavigate } from "react-router-dom";
import { formatPrice } from "../Utils/formatPrice";



function ProductDetails() {

  const navigate = useNavigate();

  function handleBuyNow(){
    navigate("/checkout", {
      state: {
        buyNowProduct : {...findProducts, quantity: 1}
      }
    });
  }

  const { id } = useParams();
  const findProducts = products.find(

    (product) => product.id === Number(id));

  const relatedProducts = products.filter(
    (related) => related.category === findProducts.category && related.id !== findProducts.id
  );
  console.log(relatedProducts)

  const {handleCart} = useContext(CartContext);

  return (
    <div className="row mx-2 mx-md-4 mt-3" >
      <div className="left-div col-12 col-md-5">
        <img src={findProducts.image} alt={findProducts.name} />
        <div className="button-group">
          <button className="btn btn-primary" onClick={() => handleCart(findProducts)} >Add to Cart</button>

          <button className="btn btn-warning"  onClick={handleBuyNow} disabled={findProducts.Stock === 0}> Buy now</button>

        </div>
      </div>

      <div className="right-div col-12 col-md-7">
        <h2 > {findProducts.name}</h2>
        <span className="product-rating ">★ {findProducts.rating}</span>
        <div className="d-flex align-items-center gap-2 flex-wrap ">
          <p className=" fw-bold mb-2"> ₹{formatPrice(findProducts.price)}</p>
          <p className="text-decoration-line-through text-muted small mb-2 "> ₹{formatPrice(findProducts.originalprice)}</p>
        </div>
        <span className="text-success discount">{findProducts.discount}% OFF</span>

        <div className="product-description">
          <h4>Product Description</h4>
          <p className="">{findProducts.description}</p>
          <h6 className="fw-bold">Specifications</h6>
          <p>{findProducts.specification}</p>
          <h6 className="fw-bold">Warranty</h6>
          <p >{findProducts.warranty}</p>
          <h6 className="fw-bold">Available Stocks</h6>
          <p className={findProducts.Stock > 0 ? "text-success" : "text-danger"} >{findProducts.Stock > 0 ? findProducts.Stock + " Available" : " Out of Stocks"}</p>
        </div>

      </div>
      {/* map method */}
      <div className="related-products col-12 ">
        <h3>Related Products</h3>

        <div className="row g-3">
          {relatedProducts.map((related) => (
            <div key={related.id} className="col-6 col-md-4 col-lg-2 " >
              <ProductCard  product={related} />
            </div>
          ))} 
        </div>

      </div>

    </div>
  )


}
export default ProductDetails;