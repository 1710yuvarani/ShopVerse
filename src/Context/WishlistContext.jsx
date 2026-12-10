import { createContext, useState, useEffect, useContext } from "react";
import { AuthContext } from "./AuthContext";


export const WishlistContext = createContext();

function WishlistProvider({ children }) {
    const { user } = useContext(AuthContext);

    const wishlistKey = user ? `wishlist_${user.id}` : "wishlist_guest";

    return (
        <UserWishlistProvider key={wishlistKey} wishlistKey={wishlistKey}>
            {children}
        </UserWishlistProvider>
    );
}

function UserWishlistProvider({children, wishlistKey}){

    const [wishlist, setWishlist] = useState(() => {
       const savedWishlist = localStorage.getItem(wishlistKey);

       return savedWishlist ? JSON.parse(savedWishlist) : [];
    });

    useEffect(() => {
    localStorage.setItem(wishlistKey, JSON.stringify(wishlist));
}, [wishlist, wishlistKey]);

    return(
       
           <WishlistContext.Provider value={{wishlist, setWishlist}}>
            {children}
           </WishlistContext.Provider>
        
    );
}
export default WishlistProvider;