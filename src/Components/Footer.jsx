import "../Styles/Footer.css";
import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaYoutube, FaMoneyBillWave } from "react-icons/fa";

function Footer() {
  return (

    <footer className=" shop-footer row mx-0">
      <div className="brand-name col-12 col-md-3 col-lg-3">
        <h5><Link to="/" className="navbar-brand">Shop<span>Verse</span></Link></h5>
        <p>Shop smart with ShopVerse — quality products, affordable prices, and seamless shopping. </p>
      </div>

      <div className="quick-links col-6 col-md-3 col-lg-3">
        <h5>Quick Links</h5>
        <ul className="links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/cart">Cart</Link></li>
          <li><Link to="/wishlist">Wishlist</Link></li>
          <li><Link to="/myorders">My Orders</Link></li>
        </ul>
      </div>

      <div className="footer-categories col-6 col-md-3 col-lg-3">
        <h5>Categories</h5>
        <ul>
          <li><Link to="/category/Mobile">Mobile</Link></li>
          <li><Link to="/category/Electronics">Electronics</Link></li>
          <li><Link to="/category/Fashion">Fashion</Link></li>
          <li><Link to="/category/Furniture">Furniture</Link></li>
          <li><Link to="/category/Beauty">Beauty</Link></li>
          <li><Link to="/category/Appliances">Appliances</Link></li>
        </ul>
      </div>

      <div className="online-links col-12 col-md-3 col-lg-3">

        <h5>Follow Us</h5>
        <ul>
          <li><FaFacebook /></li>
          <li><FaInstagram /></li>
          <li><FaYoutube /></li>
        </ul>
        <h5>Payment Method</h5>
        <p><FaMoneyBillWave className="me-1" /> Cash on Delivery </p>
      </div>

      <p className="footer-copyright">© 2026 ShopVerse. All rights reserved.</p>

    </footer>
  )

}
export default Footer;