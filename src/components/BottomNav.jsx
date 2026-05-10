import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, ShoppingBag, Heart, User, LayoutGrid } from 'lucide-react';
import { useCart } from '../context/CartContext';

const BottomNav = () => {
  const location = useLocation();
  const { cart, wishlist } = useCart();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="bottom-nav d-lg-none">
      <Link to="/" className={`nav-item ${isActive('/') ? 'active' : ''}`}>
        <Home size={24} />
        <span>Home</span>
      </Link>
      <Link to="/shop" className={`nav-item ${isActive('/shop') ? 'active' : ''}`}>
        <LayoutGrid size={24} />
        <span>Shop</span>
      </Link>
      <Link to="/cart" className={`nav-item ${isActive('/cart') ? 'active' : ''}`}>
        <div className="icon-badge">
          <ShoppingBag size={24} />
          {cart.length > 0 && <span className="badge">{cart.length}</span>}
        </div>
        <span>Cart</span>
      </Link>
      <Link to="/wishlist" className={`nav-item ${isActive('/wishlist') ? 'active' : ''}`}>
        <div className="icon-badge">
          <Heart size={24} />
          {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
        </div>
        <span>Wishlist</span>
      </Link>
      <Link to="/login" className={`nav-item ${isActive('/login') ? 'active' : ''}`}>
        <User size={24} />
        <span>Account</span>
      </Link>
    </div>
  );
};

export default BottomNav;
