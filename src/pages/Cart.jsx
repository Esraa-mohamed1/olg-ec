import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, Minus, Plus } from 'lucide-react';
import Swal from 'sweetalert2';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    Swal.fire({
      title: 'Success!',
      text: 'Order placed successfully!',
      icon: 'success',
      confirmButtonText: 'OK',
      confirmButtonColor: '#f7941d'
    }).then(() => {
      clearCart();
    });
  };

  return (
    <section className="cart-area section-padding">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="section-title">
              <h2>Your Cart</h2>
            </div>
          </div>
        </div>
        {cart.length === 0 ? (
          <div className="text-center py-5">
            <h3>Your cart is empty</h3>
            <Link to="/shop" className="btn bg-primary mt-3">Go to Shop</Link>
          </div>
        ) : (
          <div className="row">
            <div className="col-lg-8">
              <div className="cart-table-wrapper">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Price</th>
                      <th>Quantity</th>
                      <th>Subtotal</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {cart.map(item => (
                      <tr key={item.id}>
                        <td>
                          <div className="cart-product">
                            <img src={item.img} alt={item.title} width="60" />
                            <span>{item.title}</span>
                          </div>
                        </td>
                        <td>${item.price}</td>
                        <td>
                          <div className="quantity-control d-flex align-items-center">
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus size={14} /></button>
                            <span>{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus size={14} /></button>
                          </div>
                        </td>
                        <td>${item.price * item.quantity}</td>
                        <td>
                          <button onClick={() => removeFromCart(item.id)} className="text-danger border-0 bg-transparent">
                            <Trash2 size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="cart-summary">
                <h3>Summary</h3>
                <div className="summary-item d-flex justify-content-between">
                  <span>Subtotal</span>
                  <span>${total}</span>
                </div>
                <div className="summary-item d-flex justify-content-between">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div className="summary-total d-flex justify-content-between mt-3 pt-3 border-top">
                  <strong>Total</strong>
                  <strong>${total}</strong>
                </div>
                <button onClick={handleCheckout} className="btn bg-primary w-100 mt-4">Proceed to Checkout</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Cart;
