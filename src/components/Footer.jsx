import React from 'react';
import { Link } from 'react-router-dom';
import whiteLogo from '../assets/img/logo/white.png';

const Footer = () => {
  return (
    <footer>
      <div className="container">
        {/* Newsletter Area Start */}
        <div className="row align-items-center newsletter-area">
          <div className="col-lg-5">
            <div className="newsletter-area-text">
              <h4 className="text-white">Subscribe to get notification.</h4>
              <p>
                Stay updated with our latest collections and exclusive offers.
              </p>
            </div>
          </div>
          <div className="col-lg-6 offset-lg-1">
            <div className="newsletter-area-button">
              <form action="#" onSubmit={(e) => e.preventDefault()}>
                <div className="form">
                  <input
                    type="email"
                    name="email"
                    id="mail"
                    placeholder="Enter your email address"
                    className="form-control"
                  />
                  <button className="btn bg-secondary border text-capitalize">Subscribe</button>
                </div>
              </form>
            </div>
          </div>
        </div>
        {/* Newsletter Area End */}

        <div className="row main-footer">
          <div className="col-lg-4 col-md-12 col-sm-12 col-12">
            <div className="main-footer-info">
              <img src={whiteLogo} alt="Logo" className="img-fluid" />
              <p>
                Olog is your destination for premium care products. We provide high-quality skin, hair, and body care solutions tailored for your needs.
              </p>
            </div>
          </div>
          <div className="col-lg-2 offset-lg-2 col-md-4 col-sm-6 col-12">
            <div className="main-footer-quicklinks">
              <h6>Company</h6>
              <ul className="quicklink">
                <li><Link to="#">About</Link></li>
                <li><Link to="#">Help &amp; Support</Link></li>
                <li><Link to="#">Privacy Policy</Link></li>
                <li><Link to="#">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="col-lg-2 col-md-4 col-sm-6 col-12">
            <div className="main-footer-quicklinks">
              <h6>Quick links</h6>
              <ul className="quicklink">
                <li><Link to="/shop">New Release</Link></li>
                <li><Link to="/shop">Customize</Link></li>
                <li><Link to="/shop">Sale &amp; Discount</Link></li>
                <li><Link to="/shop">Men</Link></li>
                <li><Link to="/shop">Women</Link></li>
              </ul>
            </div>
          </div>
          <div className="col-lg-2 col-md-4 col-sm-6 col-12">
            <div className="main-footer-quicklinks">
              <h6>Account</h6>
              <ul className="quicklink">
                <li><Link to="/cart">Your Bag</Link></li>
                <li><Link to="/login">Profile</Link></li>
                <li><Link to="/shop">Order Completed</Link></li>
                <li><Link to="/login">Log-out</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-12">
            <div className="copyright d-flex justify-content-between align-items-center">
              <div className="copyright-text order-2 order-lg-1">
                <p>&copy; 2024. Design and Developed by <a href="#">Zakir Soft</a>. Migrated to React by Antigravity.</p>
              </div>
              <div className="copyright-links order-1 order-lg-2">
                <a href="#" className="ml-0"><i className="fab fa-facebook-f"></i></a>
                <a href="#"><i className="fab fa-twitter"></i></a>
                <a href="#"><i className="fab fa-youtube"></i></a>
                <a href="#"><i className="fab fa-instagram"></i></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

