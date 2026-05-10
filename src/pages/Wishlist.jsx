import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, ShoppingBag } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const Wishlist = () => {
  const { wishlist, removeFromWishlist, addToCart } = useCart();

  return (
    <section className="wishlist-area section-padding">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="section-title">
              <h2>My Wishlist</h2>
            </div>
          </div>
        </div>
        {wishlist.length === 0 ? (
          <div className="text-center py-5">
            <h3>Your wishlist is empty</h3>
            <Link to="/shop" className="btn bg-primary mt-3">Browse Products</Link>
          </div>
        ) : (
          <div className="row">
            {wishlist.map(product => (
              <div className="col-lg-3 col-md-4 col-sm-6 mb-4" key={product.id}>
                <div className="position-relative">
                  <ProductCard product={product} />
                  <div className="wishlist-actions mt-2 d-flex justify-content-between">
                    <button 
                      onClick={() => {
                        addToCart(product);
                        removeFromWishlist(product.id);
                      }} 
                      className="btn btn-sm bg-primary"
                      style={{ flex: 1, marginRight: '5px' }}
                    >
                      <ShoppingBag size={14} className="mr-1" /> Add to Cart
                    </button>
                    <button 
                      onClick={() => removeFromWishlist(product.id)} 
                      className="btn btn-sm btn-outline-danger"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Wishlist;
