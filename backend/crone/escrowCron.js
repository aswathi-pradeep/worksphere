// const cron = require("node-cron");
// const Order = require("../models/Order");
// const Wallet = require("../models/Wallet");
// const User = require("../models/User");

// // Runs every 30 minutes
// cron.schedule("*/30 * * * *", async () => {
//   try {
//     console.log("🔄 Escrow Cron Running...");

//     const orders = await Order.find({
//       escrowStatus: "Held",
//       status: "Completed",
//     });

//     if (!orders.length) {
//       console.log("✅ No escrow orders found");
//       return;
//     }

//     console.log(`📦 Processing ${orders.length} orders`);

//     for (const order of orders) {
//       try {
//         const commission = order.commission;
//         const freelancerAmount = order.freelancerAmount;

//         // ================= FREELANCER =================
//         let freelancerWallet = await Wallet.findOne({ user: order.freelancer });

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
//           message: "Auto escrow release",
//         });

//         await freelancerWallet.save();

//         // ================= ADMIN =================
//         const adminUser = await User.findOne({ role: "admin" });

//         if (adminUser) {
//           let adminWallet = await Wallet.findOne({ user: adminUser._id });

//           if (!adminWallet) {
//             adminWallet = new Wallet({
//               user: adminUser._id,
//               balance: 0,
//               transactions: [],
//             });
//           }

//           adminWallet.balance += commission;

//           adminWallet.transactions.push({
//             type: "credit",
//             amount: commission,
//             message: "Auto escrow commission",
//           });

//           await adminWallet.save();
//         }

//         // ================= UPDATE ORDER =================
//         order.escrowStatus = "Released";
//         order.paymentStatus = "Paid";

//         await order.save();

//         console.log(`✅ Released order ${order._id}`);

//       } catch (err) {
//         console.log("❌ Order failed:", order._id, err.message);
//       }
//     }

//     console.log("✅ Escrow Cron Completed");

//   } catch (err) {
//     console.log("❌ Cron Error:", err);
//   }
// });




const cron = require("node-cron");
const Order = require("../models/Order");
const Wallet = require("../models/Wallet");
const User = require("../models/User");
const Notification = require("../models/Notification");

cron.schedule("0 * * * *", async () => {
  try {
    console.log("🔄 Running escrow auto-release job...");

    const orders = await Order.find({
      escrowStatus: "Held",
      escrowReleaseAt: { $lte: new Date() },
      status: { $ne: "Completed" },
    });

    for (const order of orders) {
      const commission = Math.round(order.price * 0.1);
      const freelancerAmount = order.price - commission;

      // ================= FREELANCER WALLET =================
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
        message: "Escrow auto released",
      });

      await freelancerWallet.save();

      // ================= ADMIN WALLET =================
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
          message: "Commission from auto release",
        });

        await adminWallet.save();
      }

      // ================= ORDER UPDATE =================
      order.status = "Completed";
      order.escrowStatus = "Released";
      order.freelancerAmount = freelancerAmount;
      order.commission = commission;

      await order.save({ validateBeforeSave: false });

      // ================= NOTIFICATION =================
      await Notification.create({
        receiver: order.freelancer,
        sender: order.client,
        message: "Escrow automatically released ⏳💰",
        targetId: order._id,
        type: "order",
      });

      console.log(`✅ Escrow released for order ${order._id}`);
    }
  } catch (err) {
    console.log("ESCROW CRON ERROR:", err);
  }
});