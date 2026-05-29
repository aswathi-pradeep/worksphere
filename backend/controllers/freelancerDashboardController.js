// const Order = require("../models/Order");
// const Application = require("../models/Application");

// exports.getFreelancerStats = async (req, res) => {
//   try {
//     const userId = req.user._id;

//     const orders = await Order.find({ freelancer: userId });

//     let earnings = 0;
//     let activeOrders = 0;
//     let completed = 0;

//     orders.forEach((o) => {
//       const status = o.status?.toLowerCase();

//       if (status === "completed") {
//         completed++;
//         earnings += o.price || 0;
//       }

//       if (status === "accepted" || status === "in progress") {
//         activeOrders++;
//       }
//     });

//     const applications = await Application.countDocuments({
//       freelancer: userId,
//     });

//     return res.json({
//       earnings,
//       activeOrders,
//       applications,
//       completed,
//     });

//   } catch (err) {
//     console.log(err);
//     return res.status(500).json({ message: "Server error" });
//   }
// };

// // ✅ GET RECENT ORDERS (freelancer)
// exports.getFreelancerRecentOrders = async (req, res) => {
//   try {
//     const freelancerId = req.user.id;

//     const orders = await Order.find({ freelancer: freelancerId })
//       .populate("client", "name")
//       .sort({ createdAt: -1 })
//       .limit(5);

//     res.json(orders);

//   } catch (err) {
//     console.log(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };