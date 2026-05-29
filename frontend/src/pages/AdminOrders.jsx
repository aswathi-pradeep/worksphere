import { useEffect, useState } from "react";
import axios from "axios";
import AdminLayout from "../components/AdminLayout";
import { useNavigate } from "react-router-dom";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [paymentFilter, setPaymentFilter] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const ordersPerPage = 10;

  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:5000/admin/orders", {
        headers: { Authorization: `Bearer ${token}` },
      });

      console.log("ORDERS:", res.data); // debug
      setOrders(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  //  RESET PAGE WHEN FILTER CHANGES
  useEffect(() => {
    setCurrentPage(1);
  }, [search, statusFilter, paymentFilter]);

  // ❌ DELETE ORDER
  const deleteOrder = async (id) => {
    if (!window.confirm("Delete this order?")) return;

    try {
      await axios.delete(`http://localhost:5000/admin/orders/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      fetchOrders();
    } catch (err) {
      console.log(err);
    }
  };

  //  FILTER LOGIC
  const filteredOrders = orders.filter((o) => {
    const matchSearch =
      o.client?.name?.toLowerCase().includes(search.toLowerCase()) ||
      o.freelancer?.name?.toLowerCase().includes(search.toLowerCase());

    const matchStatus = statusFilter ? o.status === statusFilter : true;
    const matchPayment = paymentFilter
      ? o.paymentStatus === paymentFilter
      : true;

    return matchSearch && matchStatus && matchPayment;
  });

  //  PAGINATION
  const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);

  const indexOfLast = currentPage * ordersPerPage;
  const indexOfFirst = indexOfLast - ordersPerPage;
  const currentOrders = filteredOrders.slice(indexOfFirst, indexOfLast);

  return (
    <AdminLayout>
      <div style={{ padding: "20px" }}>
        <h1>Orders Management </h1>

        {/* 🔍 FILTERS */}
        <div
          style={{
            display: "flex",
            gap: "10px",
            margin: "20px 0",
            flexWrap: "wrap",
          }}
        >
          <input
            placeholder="Search by user..."
            onChange={(e) => setSearch(e.target.value)}
            style={{ padding: "8px" }}
          />

          <select onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">All Status</option>
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>

          <select onChange={(e) => setPaymentFilter(e.target.value)}>
            <option value="">All Payments</option>
            <option>Unpaid</option>
            <option>Paid</option>
          </select>
        </div>

        <div style={{ overflowX: "auto" }}>
          <table width="100%" border="1" cellPadding="10">
            <thead style={{ background: "#eee" }}>
              <tr>
                <th>No.</th>
                <th>Client</th>
                <th>Freelancer</th>
                <th>Title</th>
                <th>Status</th>
                <th>Payment</th>
                <th>Price</th>
                <th>View</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {currentOrders.length === 0 && (
                <tr>
                  <td colSpan="8" style={{ textAlign: "center" }}>
                    No orders found
                  </td>
                </tr>
              )}

              {currentOrders.map((o,index) => (
                <tr key={o._id}>
                  <td>
                     {indexOfFirst + index + 1}
                 </td>
                  <td>
                    <span
                      onClick={() => navigate(`/profile/${o.client?._id}`)}
                      style={{ cursor: "pointer", color: "#3498db" }}
                    >
                      {o.client?.name}
                    </span>
                  </td>

                  <td>
                    <span
                      onClick={() => navigate(`/profile/${o.freelancer?._id}`)}
                      style={{ cursor: "pointer", color: "#3498db" }}
                    >
                      {o.freelancer?.name}
                    </span>
                  </td>

                  <td>{o.gig?.title || o.job?.title}</td>

                  <td>
                    <span style={statusStyle(o.status)}>
                      {o.status}
                    </span>
                  </td>

                  <td>
                    <span style={paymentStyle(o.paymentStatus)}>
                      {o.paymentStatus}
                    </span>
                  </td>

                  <td>₹{o.price}</td>

                  <td>
                    <button
                      onClick={() => navigate(`/admin/order/${o._id}`)}
                      style={{
                        background: "#3498db",
                        color: "#fff",
                        border: "none",
                        padding: "5px 10px",
                        cursor: "pointer",
                        marginRight: "5px",
                      }}
                    >
                      View
                    </button>
                  </td>


                  <td>
                    <button
                      onClick={() => deleteOrder(o._id)}
                      style={{
                        background: "red",
                        color: "#fff",
                        border: "none",
                        padding: "5px 10px",
                        cursor: "pointer",
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

       
        <div style={{ marginTop: "20px", textAlign: "center" }}>
          <button
            onClick={() => setCurrentPage((prev) => prev - 1)}
            disabled={currentPage === 1}
            style={{ marginRight: "10px", padding: "8px 12px" }}
          >
            ⬅ Previous
          </button>

          <span>
            Page {currentPage} of {totalPages || 1}
          </span>

          <button
            onClick={() => setCurrentPage((prev) => prev + 1)}
            disabled={currentPage >= totalPages}
            style={{ marginLeft: "10px", padding: "8px 12px" }}
          >
            Next ➡
          </button>
        </div>
      </div>
    </AdminLayout>
  );
}


function statusStyle(status) {
  switch (status) {
    case "Pending":
      return { color: "orange", fontWeight: "bold" };
    case "In Progress":
      return { color: "blue", fontWeight: "bold" };
    case "Completed":
      return { color: "green", fontWeight: "bold" };
    default:
      return {};
  }
}


function paymentStyle(status) {
  return status === "Paid"
    ? { color: "green", fontWeight: "bold" }
    : { color: "red", fontWeight: "bold" };
}