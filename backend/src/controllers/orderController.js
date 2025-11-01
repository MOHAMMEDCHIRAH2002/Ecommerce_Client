import Order from "../models/Order.js";
import Notification from "../models/Notification.js";

// 📦 Create new COD order
// POST /api/orders
export const createOrder = async (req, res, next) => {
  try {
    const orderData = req.body;
    const subtotal = orderData.items.reduce((acc, i) => acc + i.price * i.qty, 0);
    const deliveryFee = orderData.deliveryFee || 0;
    const total = subtotal + deliveryFee;

    const order = await Order.create({
      ...orderData,
      subtotal,
      total,
      status: "PLACED",
      events: [{ at: new Date(), status: "PLACED", note: "Order received" }],
    });

    await Notification.create({
      orderId: order._id,
      type: "ORDER_PLACED",
      message: `New order #${order._id} placed.`,
    });

    res.status(201).json(order);
  } catch (err) {
    next(err);
  }
};

// 📋 Get all orders (admin only)
// GET /api/orders
export const getAllOrders = async (req, res, next) => {
  try {
    const { status, startDate, endDate } = req.query;
    const query = {};
    if (status) query.status = status;
    if (startDate || endDate)
      query.createdAt = {
        ...(startDate && { $gte: new Date(startDate) }),
        ...(endDate && { $lte: new Date(endDate) }),
      };

    const orders = await Order.find(query).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    next(err);
  }
};

// 📄 Get order by ID
// GET /api/orders/:id
export const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id).populate('items.productId');
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json(order);
  } catch (err) {
    next(err);
  }
};

// 🔄 Update order status (admin)
// PUT /api/orders/:id/status
export const updateOrderStatus = async (req, res, next) => {
  try {
    const { status, note, assignedCourier } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.status = status;
    order.assignedCourier = assignedCourier || order.assignedCourier;
    order.events.push({ at: new Date(), status, note });
    await order.save();

    await Notification.create({
      orderId: order._id,
      type: "STATUS_CHANGED",
      message: `Order #${order._id} updated to ${status}.`,
    });

    res.json(order);
  } catch (err) {
    next(err);
  }
};

// 🚚 Track order (public)
// GET /api/orders/track/:id
export const trackOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json({
      orderId: order._id,
      status: order.status,
      events: order.events,
      customer: order.customer.name,
      total: order.total,
    });
  } catch (err) {
    next(err);
  }
};
