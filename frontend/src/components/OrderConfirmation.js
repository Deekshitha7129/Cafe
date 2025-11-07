import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';
import { FaCheckCircle, FaShoppingCart, FaSpinner } from 'react-icons/fa';
import './OrderConfirmation.css';

// Helper to format price values
const formatPrice = (price) => {
  return parseFloat(price || 0).toFixed(2);
};

const OrderConfirmation = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const token = localStorage.getItem('authToken');
        const response = await axios.get(`http://localhost:8000/order/${orderId}`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        
        if (response.data.success) {
          setOrder(response.data.order);
        } else {
          const errorMsg = response.data.error || 'Failed to load order details';
          setError(errorMsg);
          toast.error(errorMsg);
        }
      } catch (err) {
        console.error('Error fetching order:', err);
        const errorMessage = err.response?.data?.error || 'Failed to load order. Please try again later.';
        setError(errorMessage);
        
        // Redirect to home if order not found or unauthorized
        if (err.response?.status === 404 || err.response?.status === 401) {
          toast.error('Please log in to view this order');
          navigate('/login', { state: { from: `/order-confirmation/${orderId}` } });
          return;
        }
        
        toast.error(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    if (orderId) {
      fetchOrder();
    } else {
      setError('No order ID provided');
      setLoading(false);
      navigate('/');
    }
  }, [orderId, navigate]);

  const handleContinueShopping = () => {
    navigate('/');
  };

  // Render loading state
  if (loading) {
    return (
      <div className="order-confirmation loading">
        <FaSpinner className="spinner" />
        <p>Loading your order details...</p>
      </div>
    );
  }

  // Render error state
  if (error || !order) {
    return (
      <div className="order-confirmation error">
        <h2>Order Not Found</h2>
        <p className="error-message">{error || 'Unable to load order details'}</p>
        <button 
          onClick={handleContinueShopping}
          className="btn btn-primary"
        >
          <FaShoppingCart /> Continue Shopping
        </button>
      </div>
    );
  }

  // Render order details
  return (
    <div className="order-confirmation">
      <div className="confirmation-header">
        <FaCheckCircle className="success-icon" />
        <h1>Order Confirmed!</h1>
        <p className="order-number">Order #: {order._id}</p>
        <p className="confirmation-message">
          Thank you for your order. We've received it and it's being processed.
        </p>
      </div>

      <div className="order-summary">
        <h2>Order Summary</h2>
        <div className="order-items">
          {order.items && order.items.length > 0 ? (
            order.items.map((item, index) => (
              <div key={`${item.item || index}`} className="order-item">
                <div className="item-details">
                  <span className="item-name">{item.name || `Item ${index + 1}`}</span>
                  <span className="item-quantity">x {item.quantity || 1}</span>
                </div>
                <span className="item-total">
                  ${formatPrice((item.price || 0) * (item.quantity || 1))}
                </span>
              </div>
            ))
          ) : (
            <div className="no-items">No items in this order</div>
          )}
        </div>

        <div className="order-totals">
          <div className="total-row">
            <span>Subtotal</span>
            <span>${formatPrice(order.totalPrice)}</span>
          </div>
          <div className="total-row grand-total">
            <span>Total</span>
            <span>${formatPrice(order.totalPrice)}</span>
          </div>
        </div>
      </div>

      <div className="order-status">
        <h3>Order Status</h3>
        <div className={`status-badge status-${order.status || 'pending'}`}>
          {(order.status || 'pending').charAt(0).toUpperCase() + (order.status || 'pending').slice(1)}
        </div>
        <p className="status-message">
          {order.status === 'pending' && 'Your order has been received and is being processed.'}
          {order.status === 'processing' && 'Your order is being prepared.'}
          {order.status === 'completed' && 'Your order has been completed.'}
          {order.status === 'cancelled' && 'Your order has been cancelled.'}
          {!['pending', 'processing', 'completed', 'cancelled'].includes(order.status) && 
            'Your order status is being updated.'}
        </p>
      </div>

      <div className="order-actions">
        <button 
          onClick={handleContinueShopping}
          className="btn btn-primary"
        >
          <FaShoppingCart /> Continue Shopping
        </button>
      </div>
    </div>
  );
};

export default OrderConfirmation;
