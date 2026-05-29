const Order = require("../models/Order");
const Job = require("../models/Job");

// ✅ CLIENT STATS
exports.getClientStats = async (req, res) => {
  try {
    const clientId = req.user.id;

    const orders = await Order.find({ client: clientId });

    const totalSpent = orders.reduce((sum, o) => sum + o.price, 0);

    const activeOrders = orders.filter(o =>
  ["Pending", "Accepted", "In Progress", "Revision Requested"].includes(o.status)
).length;

const completed = orders.filter(o => o.status === "Completed").length;
    res.json({
      totalSpent,
      activeOrders,
      completed,
      jobsPosted: await Job.countDocuments({ client: clientId })
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
};


// ✅ RECENT ORDERS (client)
exports.getClientRecentOrders = async (req, res) => {
  try {
    const clientId = req.user.id;

    const orders = await Order.find({ client: clientId })
      .populate("freelancer", "name")
      .sort({ createdAt: -1 })
      .limit(5);

    res.json(orders);

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
};