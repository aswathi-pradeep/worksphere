import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const [activeTab, setActiveTab] = useState("Active");
  const [search, setSearch] = useState("");

  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get("http://localhost:5000/order/my", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setOrders(res.data);
    } catch (error) {
      console.log(error);
      alert("Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  
  const handleReview = async (userId) => {
    const rating = prompt("Enter rating (1-5)");
    if (!rating || rating < 1 || rating > 5) return alert("Invalid rating");

    const comment = prompt("Enter comment");

    const token = localStorage.getItem("token");

    try {
      await axios.post(
        "http://localhost:5000/review",
        { rating, comment, userId },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Review added ✅");
    } catch (error) {
      console.log(error);
    }
  };

 
  const getStatusColor = (status) => {
    switch (status) {
      case "Pending": return "orange";
      case "Accepted": return "blue";
      case "Delivered": return "purple";
      case "Completed": return "green";
      case "Rejected": return "red";
      case "Revision Requested": return "darkorange";
      default: return "gray";
    }
  };

  
  const filteredOrders = orders.filter((order) => {
    const otherPerson =
      role === "client" ? order.freelancer : order.client;

    const matchSearch =
      otherPerson?.name?.toLowerCase().includes(search.toLowerCase());

    if (!matchSearch) return false;

    if (activeTab === "Active") {
  return ["pending", "accepted", "in progress", "revision requested"]
    .includes(order.status?.toLowerCase());
}

if (activeTab === "Completed") {
  return order.status?.toLowerCase() === "completed";
}

    if (activeTab === "Delivered") return order.status === "Delivered";


    return true;
  });

  // 💰 EARNINGS
 const earnings = orders
  .filter((o) => o.paymentStatus === "Paid")
  .reduce((sum, o) => sum + (o.price || o.gig?.price || 0), 0);



  const thisMonth = new Date().getMonth();

const monthlyEarnings = orders
  .filter(o => {
    const date = new Date(o.createdAt);
    return (
      o.paymentStatus === "Paid" &&
      date.getMonth() === thisMonth
    );
  })
  .reduce((sum, o) => sum + (o.price || o.gig?.price || 0), 0);


  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2> Orders Dashboard</h2>

      
      {role === "freelancer" && (
  <div style={{
    background: "#fff",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "15px",
    border: "1px solid #eee"
  }}>
    <h2 style={{ color: "green", margin: 0 }}>
      💰 Total Earnings: ₹{earnings}
    </h2>

    <p style={{ color: "gray", marginTop: "5px" }}>
      Completed Orders: {
        orders.filter(o => o.status === "Completed").length
      }
    </p>

    <p style={{ color: "#555" }}>
  📈 This Month: ₹{monthlyEarnings}
</p>


<button onClick={() => navigate("/payments")}>
  📊 View  Analytics
</button>

{role === "freelancer" && (
                 <button onClick={() => navigate("/wallet")}>
                   Wallet
                </button>
              )}

  </div>
)}

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search by user..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "100%",
          margin: "10px 0",
          borderRadius: "8px",
          border: "1px solid #ccc",
        }}
      />

      {/* TABS */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
        {["Active", "Delivered", "Completed",].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: "8px 15px",
              borderRadius: "20px",
              border: "none",
              cursor: "pointer",
              background: activeTab === tab ? "#111" : "#ddd",
              color: activeTab === tab ? "#fff" : "#000",
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* ORDERS */}
      {filteredOrders.length === 0 ? (
        <p>No orders found</p>
      ) : (
        filteredOrders.map((order) => {
          const otherPerson =
            role === "client" ? order.freelancer : order.client;

          const lastDelivery =
            order.deliveries?.length > 0
              ? order.deliveries[order.deliveries.length - 1]
              : null;

          return (
            <div
              key={order._id}
              style={{
                border: "1px solid #ddd",
                margin: "15px 0",
                padding: "15px",
                borderRadius: "12px",
                background: "#fafafa",
              }}
            >
              {/* USER */}
              <div
                style={{ display: "flex", gap: "10px", cursor: "pointer" }}
                onClick={() => navigate(`/profile/${otherPerson?._id}`)}
              >
                <img
                  src={
                    otherPerson?.profilePic
                      ? `http://localhost:5000/uploads/${otherPerson.profilePic}`
                      : "/default.png"
                  }
                  width="50"
                  style={{ borderRadius: "50%" }}
                />

                <div>
                  <p style={{ margin: 0 }}>
                    <b>{role === "client" ? "Freelancer" : "Client"}:</b>{" "}
                    {otherPerson?.name}
                  </p>
                </div>
              </div>

              {/* STATUS */}
              <span
                style={{
                  background: getStatusColor(order.status),
                  color: "white",
                  padding: "5px 12px",
                  borderRadius: "20px",
                  display: "inline-block",
                  marginTop: "8px",
                }}
              >
                {order.status}
              </span>

              <p style={{ marginTop: "5px" }}>
  💳 Payment:{" "}
  <span style={{
    color: order.paymentStatus === "Paid" ? "green" : "red"
  }}>
    {order.paymentStatus || "Unpaid"}
  </span>
</p>

              {/* TITLE */}
              <p style={{ marginTop: "10px" }}>
                <b>{order.gig?.title || order.job?.title}</b>
              </p>

              {role === "freelancer" && (
  <p style={{ fontSize: "14px", color: "gray" }}>
    Paid by: <b>{order.client?.name}</b>
  </p>
)}

              {/* DELIVERY */}
              {lastDelivery && (
                <p>
                  📦 {lastDelivery.message}
                </p>
              )}

              {/* ACTIONS */}
              <div style={{ marginTop: "10px", display: "flex", gap: "10px" }}>
                <button onClick={() => navigate(`/order/${order._id}`)}>
                  View
                </button>

                <button onClick={() => navigate(`/chat/${otherPerson?._id}`)}>
                  Chat
                </button>

                {order.status === "Completed" && (
                  <button onClick={() => handleReview(otherPerson?._id)}>
                    Review ⭐
                  </button>
                )}
              </div>
            </div>
          );
        })
      )}

      
    </div>
  );
}

export default MyOrders;