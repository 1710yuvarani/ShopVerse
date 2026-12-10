import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Products from "./Pages/Products";
import ProductDetails from "./Pages/ProductDetails";
import Cart from "./Pages/Cart";
import Wishlist from "./Pages/Wishlist";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import NotFound from "./Pages/NotFound";
import CheckOut from "./Pages/CheckOut";
import CategoryProducts from "./Pages/CategoryProducts";
import Navabr from "./Components/Navbar";
import { useState } from "react";
import Search from "./Pages/Search";
import WishlistProvider from "./Context/WishlistContext";
import CartProvider from "./Context/CartContext";
import MyOrders from "./Pages/MyOrders";
import AuthProvider, { AuthContext } from "./Context/AuthContext";
import Footer from "./Components/Footer";


function App() {

  const [search, setSearch] = useState("");




  return (

    <AuthProvider>
      <CartProvider>
        <WishlistProvider >

          <BrowserRouter>
            <div className="app-layout">
              <Navabr search={search} setSearch={setSearch} />
              <main className="main-content">
                <Routes>

                  <Route path="/" element={<Home />} />
                  <Route path="/products/:id" element={<Products />} />
                  <Route path="/productDetails/:id" element={<ProductDetails />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/wishlist" element={<Wishlist />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/checkout" element={<CheckOut />} />
                  <Route path="/category/:categoryName" element={<CategoryProducts />} />
                  <Route path="/search" element={<Search search={search} />} />
                  <Route path="/myorders" element={<MyOrders />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>

              <Footer />

            </div>
          </BrowserRouter >

        </WishlistProvider>

      </CartProvider>
    </AuthProvider>

  )

}
export default App;