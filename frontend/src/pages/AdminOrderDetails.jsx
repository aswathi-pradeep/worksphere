import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import AdminLayout from "../components/AdminLayout";
import "../styles/adminOrderDetails.css";

export default function AdminOrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [order, setOrder] = useState(null);

  useEffect(() => {
    fetchOrder();
  }, []);

  const fetchOrder = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/order/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setOrder(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ================= RELEASE =================
  const release = async () => {
    try {
      await axios.post(
        "http://localhost:5000/payment/admin-release",
        { orderId: id },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert("Payment released 💰");
      fetchOrder();
    } catch (err) {
      alert(err.response?.data?.message || "Release failed");
    }
  };

  // ================= REFUND =================
  const refund = async () => {
    try {
      await axios.post(
        "http://localhost:5000/payment/admin-refund",
        { orderId: id },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert("Refund done ");
      fetchOrder();
    } catch (err) {
      alert(err.response?.data?.message || "Refund failed");
    }
  };

  if (!order) {
    return (
      <AdminLayout>
        <div className="adminOrderPage">
          <p>Loading...</p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="adminOrderPage">
        {/* HEADER */}
        <div className="adminOrderHeader">
          <div>
            <h1>Order Details</h1>
            <p>Admin order management panel</p>
          </div>

          <button
            className="backBtn"
            onClick={() => navigate("/admin/orders")}
          >
            ← Back
          </button>
        </div>

        <div className="adminOrderGrid">
          {/* LEFT SIDE */}
          <div className="leftColumn">
            {/* ORDER INFO */}
            <div className="panel">
              <h3 className="sectionTitle">Order Info</h3>

              <div className="detailGrid">
                <div className="detailBox">
                  <span>Title</span>
                  <strong>{order.title}</strong>
                </div>

                <div className="detailBox">
                  <span>Price</span>
                  <strong>₹{order.price}</strong>
                </div>

                <div className="detailBox">
                  <span>Status</span>
                  <strong>{order.status}</strong>
                </div>

                <div className="detailBox">
                  <span>Payment</span>
                  <strong>{order.paymentStatus}</strong>
                </div>

                <div className="detailBox">
                  <span>Escrow Status</span>
                  <strong>{order.escrowStatus || "N/A"}</strong>
                </div>

                <div className="detailBox">
                  <span>Deadline</span>
                  <strong>
                    {order.deadline
                      ? new Date(order.deadline).toLocaleString()
                      : "N/A"}
                  </strong>
                </div>
              </div>
            </div>

            {/* CLIENT + FREELANCER */}
            <div className="panel">
              <h3 className="sectionTitle">Users</h3>

              <div className="userGrid">
                <div className="userCard">
                  <h4>Client</h4>
                  <p>{order.client?.name}</p>
                  <p>{order.client?.email}</p>
                </div>

                <div className="userCard">
                  <h4>Freelancer</h4>
                  <p>{order.freelancer?.name}</p>
                  <p>{order.freelancer?.email}</p>
                </div>
              </div>
            </div>

            {/* DELIVERIES */}
            <div className="panel">
              <h3 className="sectionTitle">Deliveries</h3>

              {order.deliveries?.length === 0 ? (
                <p className="mutedText">No deliveries yet</p>
              ) : (
                order.deliveries.map((d, i) => (
                  <div key={i} className="deliveryItem">
                    <p>{d.message}</p>

                    {d.file && (
                      <a
                        href={`http://localhost:5000/uploads/${d.file}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        View File
                      </a>
                    )}

                    <small>
                      {new Date(d.date).toLocaleString()}
                    </small>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="rightColumn">
            <div className="panel stickyPanel">
              <h3 className="sectionTitle">Admin Actions</h3>

              {order.paymentStatus === "Escrowed" && (
                <div className="actionGroup">
                  <button
                    onClick={release}
                    className="primaryBtn"
                  >
                    Release Payment 
                  </button>

                  <button
                    onClick={refund}
                    className="dangerBtn"
                  >
                    Refund Client 
                  </button>
                </div>
              )}

              {order.paymentStatus === "Released" && (
                <p className="successText">
                  ✔ Payment already released
                </p>
              )}

              {order.paymentStatus !== "Escrowed" &&
                order.paymentStatus !== "Released" && (
                  <p className="mutedText">
                    No admin payment action available
                  </p>
                )}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}