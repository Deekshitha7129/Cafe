import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './Cart.css';
import axios from 'axios';
import { FaSpinner, FaTrash, FaMinus, FaPlus } from 'react-icons/fa';

// Helper to format price values
const formatPrice = (price) => parseFloat(price).toFixed(2);

const Cart = () => {
  const [cart, setCart] = useState([]);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const navigate = useNavigate();

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  // Save cart to localStorage on changes
  useEffect(() => {
    if (cart.length > 0) {
      localStorage.setItem('cart', JSON.stringify(cart));
    }
  }, [cart]);

  // Update quantity
  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    const updatedCart = cart.map(item =>
      item._id === id ? { ...item, quantity: newQuantity } : item
    );
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  // Remove item
  const removeItem = (id) => {
    const updatedCart = cart.filter(item => item._id !== id);
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    toast.success('Item removed from cart');
  };

  // Calculate total price
  const getTotal = () => cart.reduce((total, item) => total + (item.itemPrice * item.quantity), 0);

  // Proceed to checkout
  const handleCheckout = async () => {
    if (cart.length === 0) {
      toast.error('Your cart is empty!');
      return;
    }
    const invalidItem = cart.find(item =>
      !item._id || !item.itemName || !item.itemPrice || item.quantity < 1
    );
    if (invalidItem) {
      toast.error('Invalid items in cart. Please refresh the page and try again.');
      return;
    }
    setIsCheckingOut(true);

    try {
      const orderData = {
        items: cart.map(item => ({
          item: item._id,
          name: item.itemName,
          quantity: item.quantity,
          price: item.itemPrice,
          total: item.itemPrice * item.quantity,
        })),
        totalPrice: parseFloat(getTotal()),
      };

      const response = await axios.post('http://localhost:8000/order/ordercreate', orderData, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('authToken') || ''}`,
        },
        validateStatus: status => status < 500,
      });

      if (response.data.success && response.data.order) {
        setCart([]);
        localStorage.removeItem('cart');
        toast.success('Order placed successfully!');
        navigate(`/order-confirmation/${response.data.order._id}`);
      } else {
        const errorMessage = response.data.error || 'Failed to place order. Please try again.';
        throw new Error(errorMessage);
      }
    } catch (error) {
      console.error('Error placing order:', error);
      if (error.code === 'ECONNABORTED' || error.message?.includes('timeout')) {
        toast.error('Request timed out. Please check your connection and try again.');
      } else if (error.response) {
        const { status, data } = error.response;
        if (status === 401) {
          toast.error('Please log in to complete your order');
          navigate('/login', { state: { from: '/cart' } });
        } else if (status === 400) {
          toast.error(data.error || 'Invalid order data. Please check your cart and try again.');
        } else if (status === 500) {
          toast.error('Server error. Please try again later.');
        } else {
          toast.error('Failed to place order. Please try again.');
        }
      } else {
        toast.error(error.message || 'An unexpected error occurred. Please try again.');
      }
    } finally {
      setIsCheckingOut(false);
    }
  };

  return (
    <div className="cart-container">
      <h1 className="cart-title">Your Shopping Cart</h1>
      {cart.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-cart-icon">
            <svg viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </div>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything to your cart yet.</p>
          <Link to="/menu" className="btn btn-primary">
            Browse Menu
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            <div className="cart-header">
              <h2>Items ({cart.reduce((total, item) => total + item.quantity, 0)})</h2>
            </div>
            {cart.map(item => (
              <div key={`${item._id}-${item.quantity}`} className="cart-item">
                <div className="item-image">
                  <img
                    src={item.itemImage || `https://via.placeholder.com/100/8B4513/FFFFFF?text=${(item.itemName || '?')[0]}`}
                    alt={item.itemName}
                    onError={e => {
                      e.target.onerror = null;
                      e.target.src = `https://via.placeholder.com/100/8B4513/FFFFFF?text=${(item.itemName || '?')[0]}`;
                    }}
                  />
                </div>
                <div className="item-details">
                  <h3 className="item-name">{item.itemName}</h3>
                  <p className="item-price">${formatPrice(item.itemPrice || 0)} each</p>
                  <div className="quantity-controls">
                    <button
                      className="quantity-btn"
                      onClick={() => updateQuantity(item._id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      aria-label="Decrease quantity"
                    >
                      <FaMinus />
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button
                      className="quantity-btn"
                      onClick={() => updateQuantity(item._id, item.quantity + 1)}
                      aria-label="Increase quantity"
                    >
                      <FaPlus />
                    </button>
                  </div>
                </div>
                <div className="item-total">
                  <span>${formatPrice(item.itemPrice * item.quantity)}</span>
                </div>
                <button
                  className="remove-item-btn"
                  onClick={() => removeItem(item._id)}
                  aria-label="Remove item"
                >
                  <FaTrash />
                </button>
              </div>
            ))}
            <div className="continue-shopping">
              <Link to="/menu" className="back-link">
                ← Continue Shopping
              </Link>
            </div>
          </div>
          <div className="order-summary">
            <h2>Order Summary</h2>
            <div className="summary-details">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${formatPrice(getTotal())}</span>
              </div>
              <div className="summary-row">
                <span>Delivery Fee</span>
                <span>Free</span>
              </div>
              <div className="summary-divider"></div>
              <div className="summary-row total">
                <span>Total</span>
                <span>${formatPrice(getTotal())}</span>
              </div>
              <p className="tax-notice">Tax included. Shipping calculated at checkout.</p>
              <button
                className={`checkout-btn ${isCheckingOut ? 'checkout-loading' : ''}`}
                onClick={handleCheckout}
                disabled={cart.length === 0 || isCheckingOut}
              >
                {isCheckingOut ? (
                  <>
                    <FaSpinner className="spinner" /> Processing...
                  </>
                ) : (
                  'Proceed to Checkout'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
