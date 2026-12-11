import { useState, useContext } from "react";
import { AuthContext } from "../Context/AuthContext";
import { Navigate } from "react-router-dom";
import "../Styles/MyOrders.css";
import EmptyState from "../Components/EmptyState";
import EmptyOrders from "../assets/EmptyDisplay/EmptyOrders.png";
import { formatPrice } from "../Utils/formatPrice";

function MyOrders() {

    const { user } = useContext(AuthContext);

    const [orders, setOrders] = useState(() => {
        const getOrders = localStorage.getItem("orders");
        return getOrders ? JSON.parse(getOrders) : [];
    });

    const trackingSteps = [
        "Order Placed",
        "Packed",
        "Shipped",
        "Out for Delivery",
        "Delivered"
    ];

    function handleCancel(orderID) {

        const confirmCancel = window.confirm("Are you sure you want to cancel this order?");

        if (!confirmCancel) return;

        const updatedOrders = orders.map((item) => (
            item.orderID === orderID && item.status === "Order Placed" ? { ...item, status: "Cancelled" } : item
        ));

        setOrders(updatedOrders);
        localStorage.setItem("orders", JSON.stringify(updatedOrders));
    }

    function handleRemove(orderID) {
        const confirmRemove = window.confirm("Are you sure you want to Delete this order History?");
        if (!confirmRemove) return;

        const orderRemove = orders.filter((item) => (
            item.orderID !== orderID || item.status !== "Cancelled"
        ));

        setOrders(orderRemove);

        localStorage.setItem("orders", JSON.stringify(orderRemove));
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    const myOrders = orders.filter(item => item.userId === user.id);
    console.log("Logged-in user:", user.id);
    console.log("All orders:", orders);

    return (
        <div className="container my-orders-page my-4">

            <h3 className="fw-bold mb-2">My Orders</h3>
            <p className="text-muted mb-4">View and track your orders</p>

            {myOrders.length === 0 ? (
                <div>
                    <EmptyState
                        image={EmptyOrders}
                        title="No orders yet!"
                        description="Looks like you haven't placed any orders yet. Start shopping now!"
                        buttonText="Start Shopping"
                        link="/"
                    />
                </div>
            ) : (


                myOrders.map((item) => (

                    <div key={item.orderID}>

                        <div className="order-card">

                            <div className="order-header">
                                <div>
                                    <small>Order ID</small>
                                    <h6>#{item.orderID}</h6>
                                </div>

                                <div>
                                    <small>Order Date</small>
                                    <h6>{item.orderDate}</h6>
                                </div>

                                <div>
                                    <small>Payment Method</small>
                                    <h6>{item.paymentMethod}</h6>
                                </div>

                                <span className={`order-status ${item.status === "Cancelled" ? "cancelled-status" : ""}`}>
                                    {item.status}
                                </span>
                            </div>

                            <div className="order-body">
                                {item.products.map((product) => (
                                    <div key={product.id} className="ordered-product">
                                        <img src={product.image} alt={product.name} />

                                        <div className="flex-grow-1">
                                            <h6>{product.name}</h6>
                                            <p className="text-muted mb-1">Quantity: {product.quantity}</p>
                                            <p className="fw-bold mb-0">₹{formatPrice(product.price * product.quantity)}</p>
                                        </div>
                                    </div>
                                ))}

                                {item.status !== "Cancelled" ? (
                                    <>
                                        <h6 className="fw-bold mt-4 mb-4">Delivery Tracking</h6>

                                        <div className="tracking-container">
                                            {trackingSteps.map((step, index) => (
                                                <div key={step} className={`tracking-step ${index <= trackingSteps.indexOf(item.status) ? "completed" : ""}`}>

                                                    <div className="tracking-circle">
                                                        {index <= trackingSteps.indexOf(item.status) ? "✓" : index + 1}
                                                    </div>

                                                    <span>{step}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </>
                                ) : (
                                    <div className="cancelled-message mt-3">
                                        Your order has been cancelled.
                                    </div>
                                )}

                                <hr />

                                <div className="d-flex justify-content-between align-items-center">
                                    <h6>Total Amount</h6>
                                    <h5 className="text-primary fw-bold">₹{formatPrice(item.totalPrice)}</h5>
                                </div>

                                {item.status === "Order Placed" && (
                                    <button className="btn btn-outline-danger mt-3" onClick={() => handleCancel(item.orderID)}>
                                        Cancel Order
                                    </button>
                                )}

                                {item.status === "Cancelled" && (
                                    <button className="btn btn-outline-danger mt-3" onClick={() => handleRemove(item.orderID)}> Remove Order</button>
                                )}


                            </div>
                        </div>
                    </div>
                ))
            )}
        </div>
    )
} export default MyOrders;