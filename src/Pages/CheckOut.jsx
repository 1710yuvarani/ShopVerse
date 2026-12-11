import { useContext, useState } from "react";
import { CartContext } from "../Context/CartContext";
import { useNavigate, useLocation, Navigate } from "react-router-dom";
import "../Styles/Checkout.css";
import { AuthContext } from "../Context/AuthContext";
import { formatPrice } from "../Utils/formatPrice";


function CheckOut() {

    const {user} = useContext(AuthContext);

    const { cart, setCart } = useContext(CartContext);


    const navigate = useNavigate();

    const location = useLocation();

    const buyNowProduct = location.state?.buyNowProduct;

    const checkoutProducts = buyNowProduct ? [buyNowProduct] : cart;


    const [FormData, setFormData] = useState(() => {

        const savedDetails = localStorage.getItem(`deliveryDetails_${user?.id}`);

        return savedDetails ? JSON.parse(savedDetails) : {
            name: "",
            mobile: "",
            address: "",
            city: "",
            pincode: ""
        };
    });

    function handleChange(e) {
        setFormData({
            ...FormData,
            [e.target.name]: e.target.value
        });
    }

    const totalPrice = checkoutProducts.reduce((acc, value) => (
        acc + (value.price * value.quantity)
    ), 0);

    const originalprice = checkoutProducts.reduce((acc, item) => (
        acc + (item.originalprice * item.quantity)
    ), 0);

    const discount = originalprice - totalPrice;

    const totalItems = checkoutProducts.reduce((acc, items) => (
        acc + items.quantity
    ), 0);



    function handleOrder(e) {
        e.preventDefault();
        if (checkoutProducts.length === 0) {
            return;
        }
        localStorage.setItem(`deliveryDetails_${user.id}`, JSON.stringify(FormData));

        const newOrder = {
            orderID: Date.now(),
            products: checkoutProducts,
            deliveryDetails: FormData,
            totalPrice: totalPrice,
            paymentMethod: "Cash on Delivery",
            orderDate: new Date().toLocaleDateString(),
            status: "Order Placed",
            userId: user.id 
        };

        const savedOrders = localStorage.getItem("orders");

        const previousOrders = savedOrders ? JSON.parse(savedOrders) : [];

        const updatedOrders = [...previousOrders, newOrder];

        localStorage.setItem("orders", JSON.stringify(updatedOrders));

        alert("Order placed successfully!")

        if (!buyNowProduct) {
            setCart([]);
        }
        navigate("/")
    }
         if(!user){
            return <Navigate to="/login" replace/>;
         }
         

    return (
        <div className="container checkout-page my-4">
            <h3 className="fw-bold mb-4">Checkout</h3>

            <div className="row g-4">
                <div className="col-12 col-lg-7">

                    <form className="checkout-card" onSubmit={handleOrder}>

                        <h5 className="mb-4">Delivery Details</h5>
                        <label>Full Name</label> <input type="text" className="form-control mb-3" name="name" value={FormData.name} onChange={handleChange} required />
                        <label>Mobile Number </label><input type="tel" className="form-control mb-3" name="mobile" value={FormData.mobile} onChange={handleChange} pattern="[0-9]{10}" required />
                        <label>Address</label> <textarea name="address" className="form-control mb-3" id="" value={FormData.address} onChange={handleChange} required></textarea>

                        <div className="row">
                            <div className="col-md-6">
                                <label>City</label> <input type="text" name="city" className="form-control mb-3" value={FormData.city} onChange={handleChange} required />
                            </div>
                            <div className="col-md-6">
                                <label> Pincode </label><input type="text" name="pincode" className="form-control mb-3" value={FormData.pincode} onChange={handleChange} pattern="[0-9]{6}" required />
                            </div>
                        </div>

                        <h5 className="mt-3">Payment Method</h5>
                        <div className="payment-option my-3">
                            <label>
                                <input type="radio" name="payment" value="COD" defaultChecked required />
                                Cash on Delivery
                            </label>
                            <p>Pay when your order is delivered</p>
                        </div>
                        <button type="submit" className="btn btn-primary w-100 py-2" disabled={checkoutProducts.length === 0}>
                            Place Order</button>
                    </form>
                </div>

                <div className="col-12 col-lg-5">
                    <div className="checkout-card">
                        <h5 className="mb-4">Order Summary</h5>


                        <div>

                            {checkoutProducts.map((item) => (
                                <div key={item.id} className="checkout-product">
                                    <img src={item.image} alt={item.name} />

                                    <div className="flex-grow-1">
                                        <h6>{item.name}</h6>
                                        <small>Quantity: {item.quantity}</small>
                                        <p className="fw-bold mb-0">₹{formatPrice(item.price * item.quantity)}</p>
                                        <span className="text-muted text-decoration-line-through me-2 fs-6">₹{formatPrice(item.originalprice * item.quantity)}</span>
                                        <span className="text-success fs-6">₹{formatPrice(item.originalprice - item.price) * item.quantity} OFF</span>
                                    </div>
                                </div>
                            ))}
                            <hr />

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
                            <div className="d-flex justify-content-between">
                                <h5>Total Amount:</h5>
                                <h5 className="text-primary fw-bold"> ₹{formatPrice(totalPrice)}</h5>
                            </div>
                            <hr />

                            <p>You will save <span className="text-success">₹{discount}</span> on this order...</p>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
} export default CheckOut;