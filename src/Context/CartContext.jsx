import { createContext, useState, useEffect, useContext } from "react";
import { AuthContext } from "./AuthContext";


export const CartContext = createContext();

function CartProvider({ children}) {
    const { user } = useContext(AuthContext);

    const cartKey = user ? `cart_${user.id}` : "cart_guest";

    return (
        <UserCartProvider key={cartKey} cartKey={cartKey}>
            {children}
        </UserCartProvider>
    );
}

function UserCartProvider({ children, cartKey  }) {

    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem(cartKey);

        return savedCart ? JSON.parse(savedCart) : [];
    });

    useEffect(() => {
        localStorage.setItem(cartKey, JSON.stringify(cart));
    }, [cart, cartKey]);

    // cart 
    function handleCart(product) {

        if (product.Stock === 0) {
            return;
        }

        const isInCarted = cart.some((inCart) => (
            inCart.id === product.id
        ))


        if (isInCarted) {
            setCart(cart.map((item) => (
                item.id === product.id && item.quantity < item.Stock ? { ...item, quantity: item.quantity + 1 }
                    : item
            )));
        }
        else {
            setCart([...cart, { ...product, quantity: 1 }])
        } console.log(cart);
    }

    // minus ( - )

    function decreaseQuantity(product) {
        setCart(cart.map((item) => (
            item.id === product.id && item.quantity > 1
                ? { ...item, quantity: item.quantity - 1 }
                : item
        )));
    }

    // Remove btn

    function removeProduct(product) {
        setCart(cart.filter((removeitem) => (
            removeitem.id !== product.id
        )));
    }



    return (
        <div>
            <CartContext.Provider value={{ cart, setCart, handleCart, decreaseQuantity, removeProduct }}>
                {children}
            </CartContext.Provider>
        </div>
    );
}
export default CartProvider;