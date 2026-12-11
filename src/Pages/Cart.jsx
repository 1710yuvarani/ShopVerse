import { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import CartItem from "../Components/CartItem";
import { FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";
import EmptyState from "../Components/EmptyState";
import EmptyCart from "../assets/EmptyDisplay/EmptyCart.png";
import { formatPrice } from "../Utils/formatPrice";

function Cart() {

  const { cart } = useContext(CartContext);

  const totalPrice = cart.reduce((acc, item) => (
    acc + (item.price * item.quantity)
  ), 0);

  const originalprice = cart.reduce((acc, value) => (
    acc + (value.originalprice * value.quantity)
  ), 0);


  const discount = originalprice - totalPrice;

  const totalItems = cart.reduce((acc, items) => (
    acc + items.quantity
  ), 0);

  return (
    <div className="container my-4">

      {cart.length === 0 ? (<EmptyState
        image={EmptyCart}
        title="Your cart is empty!"
        description="Explore our products and start shopping..."
        buttonText="Shop now"
        link="/"
      />
      ) : (

        <div className="row g-3">
          <div className="col-12 col-lg-8">

            {cart.map((showCart) => (
              <div key={showCart.id} >
                <CartItem product={showCart} />
              </div>
            ))}

          </div>

          <div className="col-12 col-lg-4 ">
            <div className="card border-0 shadow-sm p-4">

              <h5>Price Details</h5>
              <hr />

              <div className="details-item d-flex justify-content-between pb-1">
                <span>Price ({totalItems} items)</span>
                <strong>₹{formatPrice(originalprice)}</strong>

              </div>
              <div className="details-item d-flex justify-content-between pb-1">
                <span>Discount</span>
                <strong className="text-success"> - ₹{formatPrice(discount)}</strong>
              </div>
              <div className="details-item d-flex justify-content-between pb-1">
                <span>Delivery</span>
                <strong className="text-success">Free</strong>
              </div>

              <hr />

              <div className="d-flex justify-content-between" >
                <span> Total Price </span>
                {cart.length > 0 && (
                  <strong >₹{formatPrice(totalPrice)}</strong>
                )}
              </div>
              <hr />

                <p>You will save <span className="text-success">₹{discount}</span> on this order</p>

              <Link to="/checkout" className="btn btn-primary w-100">
                Proceed to Checkout
              </Link>
            </div>
          </div>
        </div>
      )}

    </div>

  );
}
export default Cart;