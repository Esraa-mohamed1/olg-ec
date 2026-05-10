import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart, addToWishlist } = useCart();

  return (
    <div className="product-item">
      <div className="product-item-image">
        <Link to={`/product/${product.id}`}>
          <img src={product.img} alt={product.title} className="img-fluid" />
        </Link>
        <div className="cart-icon">
          <a onClick={() => addToWishlist(product)} style={{ cursor: 'pointer' }} title="Add to Wishlist">
            <i className="far fa-heart"></i>
          </a>
          <a onClick={() => addToCart(product)} style={{ cursor: 'pointer' }} title="Add to Cart">
            <svg xmlns="http://www.w3.org/2000/svg" width="16.75" height="16.75" viewBox="0 0 16.75 16.75">
              <g id="Your_Bag" transform="translate(0.75)">
                <g id="Icon" transform="translate(0 1)">
                  <ellipse cx="0.682" cy="0.714" rx="0.682" ry="0.714" transform="translate(4.773 13.571)" fill="none" stroke="#1a2224" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                  <ellipse cx="0.682" cy="0.714" rx="0.682" ry="0.714" transform="translate(12.273 13.571)" fill="none" stroke="#1a2224" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                  <path d="M1,1H3.727l1.827,9.564a1.38,1.38,0,0,0,1.364,1.15h6.627a1.38,1.38,0,0,0,1.364-1.15L16,4.571H4.409" transform="translate(-1 -1)" fill="none" stroke="#1a2224" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                </g>
              </g>
            </svg>
          </a>
        </div>
      </div>
      <div className="product-item-info">
        <Link to={`/product/${product.id}`}>{product.title}</Link>
        <span>${product.price}</span> {product.oldPrice && <del>${product.oldPrice}</del>}
      </div>
    </div>
  );
};

export default ProductCard;

