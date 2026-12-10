import { Link } from "react-router-dom";
import "../Styles/Navbar.css";
import { FaSearch } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { FaUser, FaSignInAlt, FaUserPlus, FaBox } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { WishlistContext } from "../Context/WishlistContext";
import { CartContext } from "../Context/CartContext";
import { AuthContext } from "../Context/AuthContext";

function Navbar(props) {

  const { user, setUser } = useContext(AuthContext);
  const { cart } = useContext(CartContext);

  const cartCount = cart.reduce((acc, item) => (
    acc + item.quantity
  ), 0);

  const { wishlist } = useContext(WishlistContext);

  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    if (props.search.trim() === "") {
      return;
    }

    navigate("/search");
  };

  function handleLogout() {
    setUser(null);
    localStorage.removeItem("loggedInUser");
    navigate("/");
  }



  return (

    <nav className="navbar shop-navbar" >
      <div className="container-fluid">
        <Link to="/" className="navbar-brand">Shop<span>Verse</span></Link>
        <form className=" searchbar d-flex" role="search" onSubmit={handleSearch}>

          <FaSearch className="search-icon" />
          <input className="form-control mx-auto" type="search" placeholder="Search for products, brands and more ..." aria-label="Search"
            value={props.search} onChange={(e) => props.setSearch(e.target.value)} />
        </form>
        <div className="nav-links">
          <div className="dropdown account-dropdown">
            <button className="btn account-button dropdown-toggle text-white" data-bs-display="static" type="button" data-bs-toggle="dropdown" aria-label="Account" aria-expanded="false">
              <FaUser className="icon" /> <span className="nav-label" >{user ? `Hi, ${user.name.trim().split(" ")[0]}` : "Account"}</span></button>

            <ul className="dropdown-menu dropdown-menu-end account-menu">
              {user ? (
                <>
                  <li>
                    <Link className="dropdown-item" to="/myorders"><FaBox className="dropdown-icon" /> My Orders</Link>
                  </li>

                  <li>
                    <button className="dropdown-item"  onClick={handleLogout}>Logout</button>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link className="dropdown-item" to="/login" aria-label="Login"><FaSignInAlt className="dropdown-icon" /> Login </Link >
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/register"><FaUserPlus className="dropdown-icon" /> Register</Link>
                  </li>
                </>
              )}

            </ul>
          </div>



          <Link to="/wishlist" className="login" aria-label="Wishlist"> <FaHeart className="icon" /><span className="nav-label">Wishlist</span>
            {wishlist.length > 0 && (
              <span className="wishlist-count"> {wishlist.length}</span>
            )}
          </Link >
          <Link to="/cart" className="login" aria-label="Cart"> <FaShoppingCart className="icon" />
            <span className="nav-label">Cart</span>

            {cartCount > 0 && (
              <span className="wishlist-count">{cartCount}</span>
            )}
          </Link >


        </div>
      </div>
    </nav>

  )

}
export default Navbar;