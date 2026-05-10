import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import logo from '../assets/img/logo/logo.png';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const { cart, wishlist } = useCart();
  const location = useLocation();

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 5) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="header">
      <div className="header-top">
        <div className="container">
          <div className="row">
            <div className="col-sm-12">
              <div className="header-top-wrapper">
                <div className="header-top-info">
                  <div className="email">
                    <div className="icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16.95" height="13.4" viewBox="0 0 16.95 13.4">
                        <g id="Mail" transform="translate(0.975 0.7)">
                          <path id="Path_1" d="M3.5,4h12A1.5,1.5,0,0,1,17,5.5v9A1.5,1.5,0,0,1,15.5,16H3.5A1.5,1.5,0,0,1,2,14.5v-9A1.5,1.5,0,0,1,3.5,4Z" transform="translate(-2 -4)" fill="none" stroke="#1a2224" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" />
                          <path id="Path_2" d="M17,6,9.5,11.25,2,6" transform="translate(-2 -4.5)" fill="none" stroke="#1a2224" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" />
                        </g>
                      </svg>
                    </div>
                    <div className="text">
                      <span>olog.wetbise@mail.com</span>
                    </div>
                  </div>
                  <div className="cta">
                    <div className="icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width="13.401" height="13.401" viewBox="0 0 13.401 13.401">
                        <g id="Phone_Icon" transform="translate(0.7 0.7)">
                          <path id="Phone_Icon-2" d="M14.111,10.984v1.806A1.206,1.206,0,0,1,12.8,14a11.956,11.956,0,0,1-5.207-1.849,11.754,11.754,0,0,1-3.62-3.613A11.9,11.9,0,0,1,2.117,3.313,1.205,1.205,0,0,1,3.317,2h1.81A1.206,1.206,0,0,1,6.334,3.036a7.719,7.719,0,0,0,.422,1.692A1.2,1.2,0,0,1,6.485,6l-.766.765a9.644,9.644,0,0,0,3.62,3.613l.766-.765a1.208,1.208,0,0,1,1.273-.271,7.76,7.76,0,0,0,1.7.422,1.205,1.205,0,0,1,1.038,1.222Z" transform="translate(-2.112 -2)" fill="none" stroke="#1a2224" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" />
                        </g>
                      </svg>
                    </div>
                    <div className="text">
                      <span>+8801658 874521</span>
                    </div>
                  </div>
                </div>
                <div className="header-top-switcher">
                  <div className="language">
                    <select className="nice-select">
                      <option>English</option>
                      <option>Arabic</option>
                      <option>Bangla</option>
                    </select>
                  </div>
                  <div className="currency">
                    <select className="nice-select">
                      <option>USD</option>
                      <option>BDT</option>
                      <option>EUR</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={`header-bottom ${isSticky ? 'sticky' : ''}`}>
        <div className="container">
          <div className="d-none d-lg-block">
            <nav className="menu-area d-flex align-items-center">
              <div className="logo">
                <Link to="/"><img src={logo} alt="logo" /></Link>
              </div>
              <ul className="main-menu d-flex align-items-center">
                <li><Link className={location.pathname === '/' ? 'active' : ''} to="/">Home</Link></li>
                <li><Link to="/shop">Men</Link></li>
                <li><Link to="/shop">Women</Link></li>
                <li><Link className={location.pathname === '/shop' ? 'active' : ''} to="/shop">Shop</Link></li>
                <li className="menu-item-has-children">
                  <Link to="/category">Category
                    <svg xmlns="http://www.w3.org/2000/svg" width="9.98" height="5.69" viewBox="0 0 9.98 5.69">
                      <g id="Arrow" transform="translate(0.99 0.99)">
                        <path id="Arrow-2" d="M1474.286,26.4l4,4,4-4" transform="translate(-1474.286 -26.4)" fill="none" stroke="#1a2224" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" />
                      </g>
                    </svg>
                  </Link>
                  <ul className="sub-menu">
                    <li><Link to="/shop/clothing">Clothing</Link></li>
                    <li><Link to="/shop/shoes">Shoes</Link></li>
                    <li><Link to="/shop/accessories">Accessories</Link></li>
                  </ul>
                </li>
                <li><Link to="/shop">Sales</Link></li>
              </ul>
              <div className="search-bar">
                <input type="text" placeholder="Search for product..." />
                <div className="icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20.414" height="20.414" viewBox="0 0 20.414 20.414">
                    <g id="Search_Icon" transform="translate(1 1)">
                      <ellipse id="Ellipse_1" cx="8.158" cy="8" rx="8.158" ry="8" fill="none" stroke="#1a2224" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      <line id="Line_4" x1="3.569" y1="3.5" transform="translate(14.431 14.5)" fill="none" stroke="#1a2224" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </g>
                  </svg>
                </div>
              </div>
              <div className="menu-icon ml-auto">
                <ul>
                  <li>
                    <Link to="/wishlist">
                      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="20" viewBox="0 0 22 20">
                        <g id="Heart" transform="translate(1 1)">
                          <path id="Heart-2" d="M20.007,4.59a5.148,5.148,0,0,0-7.444,0L11.548,5.636,10.534,4.59a5.149,5.149,0,0,0-7.444,0,5.555,5.555,0,0,0,0,7.681L4.1,13.317,11.548,21l7.444-7.681,1.014-1.047a5.553,5.553,0,0,0,0-7.681Z" transform="translate(-1.549 -2.998)" fill="#fff" stroke="#1a2224" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                        </g>
                      </svg>
                      <span className="heart">{wishlist.length}</span>
                    </Link>
                  </li>
                  <li>
                    <Link to="/cart">
                      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22">
                        <g id="Icon" transform="translate(-1524 -89)">
                          <ellipse id="Ellipse_2" cx="0.909" cy="0.952" rx="0.909" ry="0.952" transform="translate(1531.364 108.095)" fill="none" stroke="#1a2224" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                          <ellipse id="Ellipse_3" cx="0.909" cy="0.952" rx="0.909" ry="0.952" transform="translate(1541.364 108.095)" fill="none" stroke="#1a2224" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                          <path id="Path_3" d="M1,1H4.636L7.073,13.752a1.84,1.84,0,0,0,1.818,1.533h8.836a1.84,1.84,0,0,0,1.818-1.533L21,5.762H5.545" transform="translate(1524 89)" fill="none" stroke="#1a2224" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                        </g>
                      </svg>
                      <span className="cart">{cart.length}</span>
                    </Link>
                  </li>
                  <li>
                    <Link to="/login">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="20" viewBox="0 0 18 20">
                        <g id="Account" transform="translate(1 1)">
                          <path id="Path_86" d="M20,21V19a4,4,0,0,0-4-4H8a4,4,0,0,0-4,4v2" transform="translate(-4 -3)" fill="none" stroke="#000" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                          <circle id="Ellipse_9" cx="4" cy="4" r="4" transform="translate(4)" fill="#fff" stroke="#000" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                        </g>
                      </svg>
                    </Link>
                  </li>
                </ul>
              </div>
            </nav>
          </div>

          {/* Mobile Nav */}
          <div className="d-lg-none">
            <div className={`sidenav ${isMobileMenuOpen ? 'open' : ''}`} style={{ width: isMobileMenuOpen ? '350px' : '0' }}>
              <div className="close-mobile-menu">
                <button className="closebtn" onClick={toggleMobileMenu}>&times;</button>
              </div>
              <div className="search-bar">
                <input type="text" placeholder="Search for product..." />
                <div className="icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20.414" height="20.414" viewBox="0 0 20.414 20.414">
                    <g id="Search_Icon" transform="translate(1 1)">
                      <ellipse id="Ellipse_1" cx="8.158" cy="8" rx="8.158" ry="8" fill="none" stroke="#1a2224" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      <line id="Line_4" x1="3.569" y1="3.5" transform="translate(14.431 14.5)" fill="none" stroke="#1a2224" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </g>
                  </svg>
                </div>
              </div>
              <ul className="mobile-menu-list">
                <li><Link to="/" onClick={toggleMobileMenu}>Home</Link></li>
                <li><Link to="/shop/clothing" onClick={toggleMobileMenu}>Clothing</Link></li>
                <li><Link to="/shop/shoes" onClick={toggleMobileMenu}>Shoes</Link></li>
                <li><Link to="/shop/accessories" onClick={toggleMobileMenu}>Accessories</Link></li>
                <li><Link to="/category" onClick={toggleMobileMenu}>All Categories</Link></li>
                <li><Link to="/shop" onClick={toggleMobileMenu}>Sales</Link></li>
              </ul>
            </div>
            <div className="mobile-nav d-flex align-items-center justify-content-between">
              <div className="logo">
                <Link to="/"><img src={logo} alt="logo" /></Link>
              </div>
              <div className="hamburger-menu">
                <span style={{ fontSize: '30px', cursor: 'pointer' }} onClick={toggleMobileMenu}>&#9776;</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {isMobileMenuOpen && <div className="overlay active" onClick={toggleMobileMenu}></div>}
    </header>
  );
};

export default Header;

