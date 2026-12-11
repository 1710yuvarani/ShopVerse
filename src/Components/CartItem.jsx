import { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import "../Styles/CartItem.css";
import {FaTrash} from "react-icons/fa";
import { formatPrice } from "../Utils/formatPrice";


function CartItem(props) {

    const { handleCart, decreaseQuantity, removeProduct } = useContext(CartContext);

    const product = props.product;

    const subTotal = props.product.price * props.product.quantity;

    const originalprice = props.product.originalprice;
    const discount = originalprice - props.product.price

    return (
        <div className="cart-item">

            <img src={props.product.image} alt={props.product.name} className="cart-image" />

            <div className="cart-info">

                <h5>{props.product.name}</h5>
                <p className="fw-bold">₹{formatPrice(props.product.price)}</p>

                <div className="quantity-controls">

                    <button onClick={() => decreaseQuantity(props.product)} disabled={props.product.quantity <= 1} > - </button>

                    <span>{props.product.quantity}</span>

                    <button onClick={() => handleCart(props.product)} disabled={props.product.quantity >= props.product.Stock}> + </button>

                </div>

                <button className="remove-btn" onClick={() => removeProduct(props.product)}><FaTrash className="my-1"/> Remove </button>
            </div>

            <div className="cart-subtotal">
                <small>Subtotal</small>
                <h5>₹{subTotal}</h5>
                <h6 className="text-success text-decoration-line-through fs-6">₹{formatPrice(originalprice)}</h6>
                <h6 className="text-success fs-6 ">- ₹{discount} OFF</h6>
            </div>

        </div>
    );
}
export default CartItem;