const User = require("../models/User");
const Order = require("../models/Order");


exports.getStats = async (req, res) => {
  try {
    const users = await User.countDocuments();
    const clients = await User.countDocuments({ role: "client" });
    const freelancers = await User.countDocuments({ role: "freelancer" });

    const orders = await Order.countDocuments();

    const paidOrders = await Order.find({ paymentStatus: "Paid" });


    const revenue = paidOrders.reduce(
      (acc, o) => acc + (o.commission || 0),
      0
    );

    const recentOrders = await Order.find()
      .populate("client", "name")
      .populate("freelancer", "name")
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      users,
      clients,        
      freelancers,   
      orders,
      revenue,
      recentOrders,
    });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};



exports.getAllUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
};


exports.blockUser = async (req, res) => {
  const { userId } = req.body;

  const user = await User.findById(userId);
  if (!user) return res.status(404).json({ message: "User not found" });

  user.isBlocked = !user.isBlocked;
  await user.save();

  res.json({ message: "Updated", user });
};



exports.getAllOrders = async (req, res) => {
  const orders = await Order.find()
    .populate("client", "name")
    .populate("freelancer", "name")
    .populate("gig", "title")
    .populate("job", "title");

  res.json(orders);
};


exports.deleteOrder = async (req, res) => {
  await Order.findByIdAndDelete(req.params.id);
  res.json({ message: "Order deleted" });
};


exports.getMonthlyRevenue = async (req, res) => {
  const data = await Order.aggregate([
    { $match: { paymentStatus: "Paid" } },
    {
      $group: {
        _id: { $month: "$createdAt" },
        revenue: { $sum: "$commission" },
      },
    },
    { $sort: { "_id": 1 } }
  ]);

  const months = [
    "Jan","Feb","Mar","Apr","May","Jun",
    "Jul","Aug","Sep","Oct","Nov","Dec"
  ];

  const formatted = data.map((d) => ({
    name: months[d._id - 1],
    value: d.revenue,
  }));

  res.json(formatted);
};


// GET all orders of a specific user (client or freelancer)
exports.getUserOrders = async (req, res) => {
  try {
    const userId = req.params.id;

    const orders = await Order.find({
      $or: [
        { client: userId },
        { freelancer: userId }
      ]
    })
      .populate("client", "name email")
      .populate("freelancer", "name email")
      .populate("gig")
      .populate("job");

    res.json(orders);

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
};