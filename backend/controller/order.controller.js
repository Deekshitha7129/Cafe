// orderController.js
const OrderModel = require('../models/order.model');
const ItemModel  = require('../models/item.model');

const orderController = {
  // Controller function for creating a new order
  async createOrder(req, res) {
    try {
      const { items: orderItems, totalPrice } = req.body;

      // Validate request
      if (!orderItems || !Array.isArray(orderItems) || orderItems.length === 0) {
        return res.status(400).json({
          success: false,
          error: 'No items in the order'
        });
      }

      // Validate each item in the order
      for (const item of orderItems) {
        if (!item.item || !item.quantity || !item.price) {
          return res.status(400).json({
            success: false,
            error: 'Each item must have an ID, quantity, and price'
          });
        }
        if (item.quantity < 1) {
          return res.status(400).json({
            success: false,
            error: 'Quantity must be at least 1'
          });
        }
      }

      // Calculate total if not provided
      const calculatedTotal = orderItems.reduce(
        (sum, item) => sum + (item.price * item.quantity), 0
      );

      // Create the new order
      const order = new OrderModel({
        items: orderItems.map(item => ({
          item: item.item,
          name: item.name || `Item ${item.item.substring(0, 6)}...`,
          quantity: item.quantity,
          price: item.price,
          total: item.price * item.quantity
        })),
        totalPrice: totalPrice || calculatedTotal,
        status: 'pending'
      });

      // Save the order to the database
      const savedOrder = await order.save();

      // Populate the items for the response
      const populatedOrder = await OrderModel.findById(savedOrder._id)
        .populate('items.item', 'itemName itemImage')
        .lean();

      // Send success response with the created order
      res.status(201).json({
        success: true,
        message: 'Order created successfully',
        order: populatedOrder
      });

    } catch (error) {
      console.error('Error creating order:', error);
      
      // More specific error handling
      if (error.name === 'ValidationError') {
        return res.status(400).json({
          success: false,
          error: 'Validation Error',
          details: Object.values(error.errors).map(err => err.message).join(', ')
        });
      }
      
      res.status(500).json({
        success: false,
        error: 'Failed to create order',
        details: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
      });
    }
  },

  // Controller function for getting all orders
  async getAllOrders(req, res) {
    try {
      const orders = await OrderModel.find().populate('items'); // Populate the 'items' field;
      
      res.json({ 
        success: true, 
        orders 
      });

    } catch (error) {
      console.error('Error getting orders:', error);
      res.status(500).json({ success: false, error: 'Internal server error' });
    }
  },

  // Controller function for getting a single order by ID
  async getOrderById(req, res) {
    try {
      const { orderId } = req.params;
      
      if (!mongoose.Types.ObjectId.isValid(orderId)) {
        return res.status(400).json({ 
          success: false, 
          error: 'Invalid order ID format' 
        });
      }
      
      const order = await OrderModel.findById(orderId);
      
      if (!order) {
        return res.status(404).json({ 
          success: false, 
          error: 'Order not found' 
        });
      }
      
      res.json({ 
        success: true, 
        order 
      });
      
    } catch (error) {
      console.error('Error getting order by ID:', error);
      res.status(500).json({ 
        success: false, 
        error: 'Internal server error',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  },

  // Controller function for updating an order by ID
  async updateOrder(req, res) {
    try {
      const { orderId } = req.params;
      const updateData = req.body;

      const updatedOrder = await OrderModel.findByIdAndUpdate(orderId, updateData, { new: true });
      if (!updatedOrder) {
        return res.status(404).json({ success: false, error: 'Order not found' });
      }

      res.json({ success: true, order: updatedOrder });
    } catch (error) {
      console.error('Error updating order:', error);
      res.status(500).json({ success: false, error: 'Internal server error' });
    }
  },

  // Controller function for deleting an order by ID
  async deleteOrder(req, res) {
    try {
      const { orderId } = req.params;

      const deletedOrder = await OrderModel.findByIdAndDelete(orderId);
      if (!deletedOrder) {
        return res.status(404).json({ success: false, error: 'Order not found' });
      }

      res.json({ success: true, message: 'Order deleted successfully' });
    } catch (error) {
      console.error('Error deleting order:', error);
      res.status(500).json({ success: false, error: 'Internal server error' });
    }
  },
};

module.exports = orderController;
