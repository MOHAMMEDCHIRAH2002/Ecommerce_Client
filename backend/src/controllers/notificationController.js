import Notification from "../models/Notification.js";

// Get all notifications (Admin)
export const getNotifications = async (req, res, next) => {
  try {
    const { read } = req.query;
    const filter = {};
    if (read === "false") filter.read = false;
    if (read === "true") filter.read = true;

    const notifications = await Notification.find(filter)
      .sort({ createdAt: -1 })
      .limit(50);

    res.json(notifications);
  } catch (err) {
    next(err);
  }
};

// Mark as read
export const markNotificationRead = async (req, res, next) => {
  try {
    const notif = await Notification.findById(req.params.id);
    if (!notif) return res.status(404).json({ message: "Notification not found" });

    notif.read = true;
    await notif.save();

    res.json({ message: "Marked as read" });
  } catch (err) {
    next(err);
  }
};
