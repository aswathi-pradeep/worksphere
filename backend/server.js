const express = require("express");
const mongoose = require("mongoose");
const http = require("http"); // ✅ ADD
const app = express();
const dotenv = require("dotenv");
const cors = require("cors");
const { Server } = require("socket.io"); // ✅ ADD

const connectDB = require("./config/db");

dotenv.config();

// 🔹 Routes
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const jobRoutes = require("./routes/jobRoutes");
const bidRoutes = require("./routes/bidRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const gigRoutes = require("./routes/gigRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const orderRoutes = require("./routes/orderRoutes");
const notificationRoutes = require("./routes/notifiactionRoutes");
const activityRoutes = require("./routes/activityRoutes");
const wishlistRoutes = require("./routes/wishlistRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const adminRoutes = require("./routes/adminRoute");
const walletRoutes = require("./routes/walletRoutes");
const reportRoutes = require("./routes/reportRoutes");
const contactRoutes = require("./routes/contactRoutes")

// ✅ ADD CHAT ROUTE
const chatRoutes = require("./routes/chatRoutes");

const { protect } = require("./middleware/protectMiddileware");

require("./crone/escrowCron");

const freelancerDashboardRoutes = require("./routes/freelancerDahboardRoutes");
const clientDashboardRoutes = require("./routes/clientDashboardRoutes");

// 🔹 DB
connectDB();

// 🔹 Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// 🔹 API Routes
app.use("/auth", authRoutes);
app.use("/user", userRoutes);
app.use("/job", jobRoutes);
app.use("/bids", bidRoutes);
app.use("/review", reviewRoutes);
app.use("/gig", gigRoutes);
app.use("/application", applicationRoutes);
app.use("/order", orderRoutes);
app.use("/notifications", notificationRoutes);
app.use("/activity", activityRoutes);
app.use("/wishlist", protect, wishlistRoutes);
app.use("/payment", paymentRoutes);
app.use("/admin", adminRoutes);
app.use("/wallet", walletRoutes);
app.use("/report", reportRoutes);
app.use("/contact",contactRoutes);

// ✅ CHAT ROUTE
app.use("/api/chat", chatRoutes);

// app.use("/freelancer", freelancerDashboardRoutes);
app.use("/client", clientDashboardRoutes);

// ===================================
// 🔥 SOCKET.IO SETUP (IMPORTANT)
// ===================================

// ❌ REMOVE app.listen
// ✅ CREATE SERVER
const server = http.createServer(app);

// ✅ SOCKET SETUP
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", // ✅ FIXED
    methods: ["GET", "POST"],
  },
});

// ✅ SOCKET LOGIC
io.on("connection", (socket) => {
  console.log("🟢 User connected:", socket.id);

  socket.on("joinRoom", (orderId) => {
    socket.join(orderId);
  });

  socket.on("sendMessage", (data) => {
    io.to(data.orderId).emit("receiveMessage", data);
  });

  socket.on("disconnect", () => {
    console.log("🔴 User disconnected:", socket.id);
  });
});

// ===================================
// 🚀 START SERVER
// ===================================

const PORT = process.env.PORT || 5000;

server.listen(PORT, () =>
  console.log(`🚀 Server running on port ${PORT}`)
);