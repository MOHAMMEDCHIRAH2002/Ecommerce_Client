import Order from "../models/Order.js";

// GET /api/stats
export const getStats = async (req, res, next) => {
  try {
    const totalOrders = await Order.countDocuments();
    const totalDelivered = await Order.countDocuments({ status: "DELIVERED" });
    const totalRevenueAgg = await Order.aggregate([
      { $match: { status: "DELIVERED" } },
      { $group: { _id: null, totalRevenue: { $sum: "$total" } } },
    ]);
    const totalRevenue = totalRevenueAgg[0]?.totalRevenue || 0;

    const revenueByCategory = await Order.aggregate([
      { $match: { status: "DELIVERED" } },
      { $unwind: "$items" },
      {
        $group: {
          _id: "$items.category",
          total: { $sum: { $multiply: ["$items.price", "$items.qty"] } },
        },
      },
    ]);

    const ordersByStatus = await Order.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    res.json({
      totalOrders,
      totalDelivered,
      totalRevenue,
      revenueByCategory,
      ordersByStatus,
    });
  } catch (err) {
    next(err);
  }
};
