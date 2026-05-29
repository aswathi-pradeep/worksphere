import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function AdminUserOrders() {
  const { id } = useParams();
  const token = localStorage.getItem("token");

  const [orders, setOrders] = useState([]);

  const navigate = useNavigate()

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const res = await axios.get(
      `http://localhost:5000/admin/user-orders/${id}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setOrders(res.data);
  };

  const updateStatus = async (orderId, status) => {
    await axios.put(
      `http://localhost:5000/admin/order/status/${orderId}`,
      { status },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    fetchOrders();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>User Orders </h2>

      {orders.map((o) => (
        <div key={o._id} style={{ border: "1px solid #ddd", padding: 10, marginBottom: 10 }}>
          
          <p><b>Title:</b> {o.gig?.title || o.job?.title}</p>
          <p><b>Status:</b> {o.status}</p>
          <p><b>Payment:</b> {o.paymentStatus}</p>
          <p><b>Price:</b> ₹{o.price}</p>

          <button onClick={() => updateStatus(o._id, "In Progress")}>
            In Progress
          </button>

          <button onClick={() => updateStatus(o._id, "Completed")}>
            Complete
          </button>


          <button
  onClick={() => navigate(`/order/${o._id}`)}
  style={{
    background: "#27ae60",
    color: "#fff",
    border: "none",
    padding: "5px 10px",
    cursor: "pointer",
    marginRight: "8px"
  }}
>
  View
  </button>

        </div>
      ))}
    </div>
  );
}

export default AdminUserOrders;