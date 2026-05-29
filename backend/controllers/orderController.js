const Order = require("../models/Order");
const Gig = require("../models/Gig");
const Notification = require("../models/Notification");
const Activity = require("../models/Activity");
const Wallet = require("../models/Wallet")
const User = require("../models/User");
const Job = require("../models/Job")

// ================== CREATE ORDER ==================
exports.createOrder = async (req, res) => {
  try {
    if (req.user.role !== "client") {
      return res.status(403).json({ message: "Only clients can place orders" });
    }

    const { gigId, jobId, applicationId, freelancerId } = req.body;

    let orderData = {
      client: req.user._id,
      status: "Pending",
    };

    let targetUser;
    let title = "";

    // ================= GIG FLOW =================
    if (gigId) {
      const gig = await Gig.findById(gigId);
      if (!gig) return res.status(404).json({ message: "Gig not found" });

     
  orderData.gig = gigId;
  orderData.freelancer = gig.user;
  orderData.type = "gig";

  // 🔥 SNAPSHOT (IMPORTANT)
  orderData.title = gig.title;
  orderData.price = gig.price;
  orderData.proposal = gig.description;

  targetUser = gig.user;
  title = gig.title;
}

    // ================= JOB FLOW =================
    if (jobId && applicationId) {
      const job = await Job.findById(jobId);
      if (!job) return res.status(404).json({ message: "Job not found" });

       orderData.job = jobId;
  orderData.application = applicationId;
  orderData.freelancer = freelancerId;
  orderData.type = "job";

  // 🔥 SNAPSHOT (IMPORTANT)
  orderData.title = job.title;
  orderData.price = job.budget;
  orderData.proposal = job.description;

  targetUser = freelancerId;
  title = job.title;
}

    const order = new Order(orderData);

   
    await order.save({ validateBeforeSave: false });

    // ================= NOTIFICATION =================
    await Notification.create({
      receiver: targetUser,
      sender: req.user._id,
      message: `New order received for "${title}"`,
      targetId: order._id,
      type: "order",
    });

    // ================= ACTIVITY =================
    await Activity.create({
      user: req.user._id,
      type: "order",
      targetId: order._id,
      message: `You placed an order for "${title}"`,
    });

    res.status(201).json({
      message: "Order created successfully",
      order,
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
};


// ================== GET MY ORDERS ==================
// exports.getMyOrders = async (req, res) => {
//   try {
//     const orders = await Order.find({
//       $or: [
//         { client: req.user._id },
//         { freelancer: req.user._id },
//       ],
//     })
//       .populate("gig", "title")
//       .populate("client", "name profilePic")
//       .populate("freelancer", "name profilePic");

//     res.json(orders);

//   } catch (error) {
//     res.status(500).json({ message: "Server error" });
//   }
// };


exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      $or: [
        { client: req.user._id },
        { freelancer: req.user._id },
      ],
    })
      .populate("gig", "title")
      .populate("job", "title")
      .populate("client", "name profilePic")
      .populate("freelancer", "name profilePic");

    res.json(orders);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
};


exports.getOrderDetails = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("gig")
      .populate("job")
      .populate("client", "name email profilePic")
      .populate("freelancer", "name email profilePic");

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    const data = order.gig || order.job || {};

    res.json({
  _id: order._id,
  type: order.type,
  status: order.status,

  client: order.client,
  freelancer: order.freelancer,

  gig: order.gig,
  job: order.job,

  title: order.title || data.title,
  price: order.price,
  proposal: order.proposal,

  duration: data.duration || "",
  deadline: order.deadline || null,

  deliveries: order.deliveries || [],
  revisions: order.revisions || [],

  paymentStatus: order.paymentStatus,
  escrowStatus: order.escrowStatus,
});
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
};



// exports.getOrderDetails = async (req, res) => {
//   try {
//     const order = await Order.findById(req.params.id)
//       .populate("gig")
//       .populate("job")
//       .populate("client", "name email profilePic")
//       .populate("freelancer", "name email profilePic");

//     if (!order) {
//       return res.status(404).json({ message: "Order not found" });
//     }

//     const data = order.gig || order.job || {};

//     res.json({
//       _id: order._id,
//       type: order.type,
//       status: order.status,

//       client: order.client,
//       freelancer: order.freelancer,

//       gig: order.gig,
//       job: order.job,

//       // 🔥 ALWAYS SAFE
//       title: order.title || data.title,
//       price: order.price,
//       proposal: order.proposal,

//       deliveries: order.deliveries || [],
//       revisions: order.revisions || [],

//       paymentStatus: order.paymentStatus,
//     });

//   } catch (err) {
//     console.log(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };





// // ================== UPDATE STATUS ==================
// exports.updateOrderStatus = async (req, res) => {
//   try {
//     const { orderId, status } = req.body;

//     const order = await Order.findById(orderId);

//     if (!order) {
//       return res.status(404).json({ message: "Order not found" });
//     }

//     const isClient = order.client.toString() === req.user._id.toString();
//     const isFreelancer =
//       order.freelancer.toString() === req.user._id.toString();

//     // ================= GIG FLOW =================
//     if (order.type === "gig") {
//       // ================= FREELANCER ACCEPT / REJECT =================
//       if (status === "Accepted" || status === "Rejected") {
//         if (!isFreelancer) {
//           return res.status(403).json({ message: "Only freelancer can respond" });
//         }

//         if (order.status !== "Pending") {
//           return res.status(400).json({ message: "Already processed" });
//         }

//         order.status = status;
//       }

//       // ================= CLIENT START WORK =================
//       else if (status === "In Progress") {
//   if (!isClient) {
//     return res.status(403).json({ message: "Only client can start work" });
//   }

//   if (order.status !== "Accepted") {
//     return res.status(400).json({ message: "Freelancer must accept first" });
//   }

//   // already moved to escrow
//   if (order.escrowStatus === "Held") {
//     order.status = "In Progress";
//   } else {
//     let clientWallet = await Wallet.findOne({ user: order.client });

//     if (!clientWallet) {
//       clientWallet = new Wallet({
//         user: order.client,
//         balance: 0,
//         transactions: [],
//       });
//     }

//     if (clientWallet.balance < order.price) {
//       return res.status(400).json({
//         message: "Insufficient wallet balance",
//       });
//     }

//     // deduct from client wallet
//     clientWallet.balance -= order.price;

//     clientWallet.transactions.push({
//       type: "debit",
//       amount: order.price,
//       message: "Payment moved to escrow",
//     });

//     await clientWallet.save();

//     // hold in escrow
//     order.escrowStatus = "Held";
//     order.paymentStatus = "Paid";
//     order.isPaid = true;

//     order.escrowReleaseAt = new Date(
//       Date.now() + 3 * 24 * 60 * 60 * 1000
//     );

//     order.status = "In Progress";
//   }
// }

//       // ================= CLIENT COMPLETE =================
//  else if (status === "Completed") {
//   if (!isClient) {
//     return res.status(403).json({ message: "Only client can complete" });
//   }

//   if (order.status !== "Delivered") {
//     return res.status(400).json({
//       message: "Work not delivered yet",
//     });
//   }

//   if (order.escrowStatus !== "Held") {
//     return res.status(400).json({
//       message: "No escrow to release",
//     });
//   }

//   const commission = Math.round(order.price * 0.1);
//   const freelancerAmount = order.price - commission;

//   // freelancer wallet
//   let freelancerWallet = await Wallet.findOne({
//     user: order.freelancer,
//   });

//   if (!freelancerWallet) {
//     freelancerWallet = new Wallet({
//       user: order.freelancer,
//       balance: 0,
//       transactions: [],
//     });
//   }

//   freelancerWallet.balance += freelancerAmount;

//   freelancerWallet.transactions.push({
//     type: "credit",
//     amount: freelancerAmount,
//     message: "Payment received from escrow",
//   });

//   await freelancerWallet.save();

//   // admin commission
//   const admin = await User.findOne({ role: "admin" });

//   if (admin) {
//     let adminWallet = await Wallet.findOne({
//       user: admin._id,
//     });

//     if (!adminWallet) {
//       adminWallet = new Wallet({
//         user: admin._id,
//         balance: 0,
//         transactions: [],
//       });
//     }

//     adminWallet.balance += commission;

//     adminWallet.transactions.push({
//       type: "credit",
//       amount: commission,
//       message: "Commission earned",
//     });

//     await adminWallet.save();
//   }

//   order.status = "Completed";
//   order.escrowStatus = "Released";
//   order.freelancerAmount = freelancerAmount;
//   order.commission = commission;
// }

//       else {
//         return res.status(400).json({ message: "Invalid status" });
//       }
//     }

//     // ================= JOB FLOW =================
//     else if (order.type === "job") {
//       if (status === "In Progress") {
//         if (!isClient) {
//           return res.status(403).json({ message: "Only client can start work" });
//         }

//         if (order.status !== "Accepted") {
//           return res.status(400).json({
//             message: "Freelancer not assigned yet",
//           });
//         }

//         const clientWallet = await Wallet.findOne({
//   user: order.client,
// });

// if (!clientWallet || clientWallet.balance < order.price) {
//   return res.status(400).json({
//     message: "Insufficient wallet balance",
//   });
// }

// clientWallet.balance -= order.price;

// clientWallet.transactions.push({
//   type: "debit",
//   amount: order.price,
//   message: "Payment moved to escrow",
// });

// await clientWallet.save();

// order.paymentStatus = "Paid";
// order.isPaid = true;
// order.status = "In Progress";
// order.escrowStatus = "Held";
// order.escrowReleaseAt = new Date(
//   Date.now() + 3 * 24 * 60 * 60 * 1000
// );
//       }

//       else if (status === "Completed") {
//         if (!isClient) {
//           return res.status(403).json({ message: "Only client can complete" });
//         }

//         if (order.status !== "Delivered") {
//           return res.status(400).json({
//             message: "Work not delivered yet",
//           });
//         }

//         if (order.escrowStatus !== "Held") {
//           return res.status(400).json({
//             message: "No escrow to release",
//           });
//         }

//         const commission = Math.round(order.price * 0.1);
//         const freelancerAmount = order.price - commission;

//         let freelancerWallet = await Wallet.findOne({
//           user: order.freelancer,
//         });

//         if (!freelancerWallet) {
//           freelancerWallet = new Wallet({
//             user: order.freelancer,
//             balance: 0,
//             transactions: [],
//           });
//         }

//         freelancerWallet.balance += freelancerAmount;

//         freelancerWallet.transactions.push({
//           type: "credit",
//           amount: freelancerAmount,
//           message: "Payment released from escrow",
//         });

//         await freelancerWallet.save();

//         const admin = await User.findOne({ role: "admin" });

//         if (admin) {
//           let adminWallet = await Wallet.findOne({
//             user: admin._id,
//           });

//           if (!adminWallet) {
//             adminWallet = new Wallet({
//               user: admin._id,
//               balance: 0,
//               transactions: [],
//             });
//           }

//           adminWallet.balance += commission;

//           adminWallet.transactions.push({
//             type: "credit",
//             amount: commission,
//             message: "Commission earned",
//           });

//           await adminWallet.save();
//         }

//         order.status = "Completed";
//         order.escrowStatus = "Released";
//         order.freelancerAmount = freelancerAmount;
//         order.commission = commission;
//       }

//       else {
//         return res.status(400).json({ message: "Invalid status" });
//       }
//     }

//     // ================= NOTIFICATION =================
//     let receiver;

//     if (req.user._id.toString() === order.client.toString()) {
//       receiver = order.freelancer;
//     } else {
//       receiver = order.client;
//     }

//     await Notification.create({
//       receiver,
//       sender: req.user._id,
//       message: `Order status updated to ${status}`,
//       targetId: order._id,
//       type: "order",
//     });

//     await Activity.create({
//       user: req.user._id,
//       type: "order",
//       targetId: order._id,
//       message: `Order status updated to ${status}`,
//     });

//     await order.save({ validateBeforeSave: false });

//     res.json({
//       message: "Status updated",
//       order,
//     });

//   } catch (err) {
//     console.log(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

exports.updateOrderStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    const isClient = order.client.toString() === req.user._id.toString();
    const isFreelancer =
      order.freelancer.toString() === req.user._id.toString();

    // ================= GIG + JOB ACCEPT / REJECT =================
    if (status === "Accepted" || status === "Rejected") {
      if (!isFreelancer) {
        return res.status(403).json({
          message: "Only freelancer can respond",
        });
      }

      if (order.status !== "Pending") {
        return res.status(400).json({
          message: "Already processed",
        });
      }

      order.status = status;
    }

    // ================= START WORK =================
  else if (status === "In Progress") {
  if (!isClient) {
    return res.status(403).json({
      message: "Only client can start work",
    });
  }

  if (order.status !== "Accepted") {
    return res.status(400).json({
      message: "Freelancer must accept first",
    });
  }

  const clientWallet = await Wallet.findOne({
    user: order.client,
  });

  if (!clientWallet || clientWallet.balance < order.price) {
    return res.status(400).json({
      message: "Insufficient wallet balance",
    });
  }

  clientWallet.balance -= order.price;

  clientWallet.transactions.push({
    type: "debit",
    amount: order.price,
    message: "Payment moved to escrow",
  });

  await clientWallet.save();

  // get duration from gig or job
  let durationText = "";

// get duration from gig or job
if (order.gig) {
  const gig = await Gig.findById(order.gig);
  durationText = gig?.duration || "";
} else if (order.job) {
  const job = await Job.findById(order.job);
  durationText = job?.duration || "";
}

// default
let days = 3;

// supports "3 - 6 days", "1-2 days", "5 days"
const numbers = durationText.match(/\d+/g);

if (numbers?.length) {
  // use last number in range
  days = Number(numbers[numbers.length - 1]);
}

// optional: save chosen duration in order
order.duration = durationText;



  order.status = "In Progress";
  order.escrowStatus = "Held";
  order.paymentStatus = "Paid";
  order.isPaid = true;

  // THIS saves deadline in DB
  order.deadline = new Date(
    Date.now() + days * 24 * 60 * 60 * 1000
  );
}

    // ================= COMPLETE ORDER =================
else if (status === "Completed") {
  if (!isClient) {
    return res.status(403).json({
      message: "Only client can complete",
    });
  }

  if (order.status !== "Delivered") {
    return res.status(400).json({
      message: "Work not delivered yet",
    });
  }

  if (order.status === "Refunded") {
    return res.status(400).json({
      message: "Order already refunded",
    });
  }

  if (order.escrowStatus !== "Held") {
    return res.status(400).json({
      message: "No escrow to release",
    });
  }



      const commission = Math.round(order.price * 0.1);
      const freelancerAmount = order.price - commission;

      let freelancerWallet = await Wallet.findOne({
        user: order.freelancer,
      });

      if (!freelancerWallet) {
        freelancerWallet = new Wallet({
          user: order.freelancer,
          balance: 0,
          transactions: [],
        });
      }

      freelancerWallet.balance += freelancerAmount;

      freelancerWallet.transactions.push({
        type: "credit",
        amount: freelancerAmount,
        message: "Payment released from escrow",
      });

      await freelancerWallet.save();

      const admin = await User.findOne({ role: "admin" });

      if (admin) {
        let adminWallet = await Wallet.findOne({
          user: admin._id,
        });

        if (!adminWallet) {
          adminWallet = new Wallet({
            user: admin._id,
            balance: 0,
            transactions: [],
          });
        }

        adminWallet.balance += commission;

        adminWallet.transactions.push({
          type: "credit",
          amount: commission,
          message: "Commission earned",
        });

        await adminWallet.save();
      }

      order.status = "Completed";
      order.escrowStatus = "Released";
      order.freelancerAmount = freelancerAmount;
      order.commission = commission;
    }

    else {
      return res.status(400).json({
        message: "Invalid status",
      });
    }

    // ================= NOTIFICATION =================
    let receiver;

    if (req.user._id.toString() === order.client.toString()) {
      receiver = order.freelancer;
    } else {
      receiver = order.client;
    }

    await Notification.create({
      receiver,
      sender: req.user._id,
      message: `Order status updated to ${status}`,
      targetId: order._id,
      type: "order",
    });

    await Activity.create({
      user: req.user._id,
      type: "order",
      targetId: order._id,
      message: `Order status updated to ${status}`,
    });

    await order.save({ validateBeforeSave: false });

    res.json({
      message: "Status updated",
      order,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Server error",
    });
  }
};




// ================== DELIVER / SUBMIT REVISION ==================
exports.deliverWork = async (req, res) => {
  try {
    const { orderId, message } = req.body;

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    if (order.freelancer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    if (!order.deliveries) order.deliveries = [];

    const isRevision = order.status === "Revision Requested";

    // ✅ store delivery
    order.deliveries.push({
      message,
      file: req.file ? req.file.filename : null,
      date: new Date(),
    });

    order.status = "Delivered";

    await order.save();

    await Activity.create({
  user: req.user._id,
  type: "order",
  targetId: order._id,
  message: "Work delivered 📦",
});

    // ✅ notification
    await Notification.create({
      receiver: order.client,
      sender: req.user._id,
      message: isRevision
        ? "Revision submitted 🔁"
        : "Work delivered 📦",
      targetId: order._id,
      type: "order",
    });

    res.json({ message: "Work submitted successfully" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
};


// ================== REQUEST REVISION ==================
exports.requestRevision = async (req, res) => {
  try {
    const { orderId, message } = req.body;

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    if (order.client.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    order.status = "Revision Requested";
    order.revisionMessage = message;

    if (!order.revisions) order.revisions = [];

    order.revisions.push({
      message,
      date: new Date(),
    });

    await order.save();

    await Notification.create({
      receiver: order.freelancer,
      sender: req.user._id,
      message: "Client requested a revision 🔄",
      targetId: order._id,
      type: "order",
    });

    await Activity.create({
  user: req.user._id,
  type: "order",
  targetId: order._id,
  message: "You requested a revision 🔄",
});

    res.json({ message: "Revision requested" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
};


// ================== FREELANCER STATS ==================
exports.getFreelancerStats = async (req, res) => {
  try {
    const userId = req.user._id;

    const orders = await Order.find({
      freelancer: userId,
    });

    let earnings = 0;
    let activeOrders = 0;
    let completed = 0;

    orders.forEach((o) => {
      if (o.status === "Completed") {
        completed++;

        // ✅ FIX: use freelancerAmount instead of price
        earnings += o.freelancerAmount || o.price || 0;
      }

      if (o.status === "In Progress" || o.status === "Accepted") {
        activeOrders++;
      }
    });

    const applications = await require("../models/Application").countDocuments({
      freelancer: userId,
    });

    res.json({
      earnings,
      activeOrders,
      applications,
      completed,
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
};



exports.refundEscrow = async (req, res) => {
  try {
    const { orderId } = req.body;

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    if (order.client.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "Not authorized",
      });
    }

    if (order.escrowStatus !== "Held") {
      return res.status(400).json({
        message: "No escrow money available",
      });
    }

    if (
      order.status === "Delivered" ||
      order.status === "Completed"
    ) {
      return res.status(400).json({
        message: "Work already delivered",
      });
    }

    // refund only after deadline
    if (!order.deadline || new Date() < order.deadline) {
      return res.status(400).json({
        message: "Deadline not reached yet",
      });
    }

    let clientWallet = await Wallet.findOne({
      user: order.client,
    });

    if (!clientWallet) {
      clientWallet = new Wallet({
        user: order.client,
        balance: 0,
        transactions: [],
      });
    }

    clientWallet.balance += order.price;

    clientWallet.transactions.push({
      type: "credit",
      amount: order.price,
      message: "Escrow refunded",
    });

    await clientWallet.save();

    order.escrowStatus = "Refunded";
    order.paymentStatus = "Refunded";
    order.status = "Cancelled";

    await order.save({ validateBeforeSave: false });

    await Notification.create({
      receiver: order.freelancer,
      sender: req.user._id,
      message: "Client refunded escrow money",
      targetId: order._id,
      type: "order",
    });

    res.json({
      message: "Money refunded successfully",
      order,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Server error",
    });
  }
};



exports.adminRefundOrder = async (req, res) => {
  try {
    const { orderId, reason } = req.body;

    if (req.user.role !== "admin") {
      return res.status(403).json({
        message: "Only admin can refund",
      });
    }

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    if (order.escrowStatus !== "Held") {
      return res.status(400).json({
        message: "Refund not available",
      });
    }

    const clientWallet = await Wallet.findOne({
      user: order.client,
    });

    if (!clientWallet) {
      return res.status(404).json({
        message: "Client wallet not found",
      });
    }

    clientWallet.balance += order.price;

    clientWallet.transactions.push({
      type: "credit",
      amount: order.price,
      message: "Admin refunded escrow amount",
    });

    await clientWallet.save();

    order.status = "Refunded";
    order.escrowStatus = "Refunded";
    order.paymentStatus = "Refunded";
    order.refundReason = reason || "Admin dispute refund";

    await order.save({ validateBeforeSave: false });

    res.json({
      message: "Refund successful",
      order,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Server error",
    });
  }
};