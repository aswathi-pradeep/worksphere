import { useEffect, useState } from "react";
import axios from "axios";
import AdminLayout from "../components/AdminLayout";

export default function AdminReports() {
  const [reports, setReports] = useState([]);
  const [notes, setNotes] = useState({});
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const res = await axios.get("http://localhost:5000/report", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setReports(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleResolve = async (id) => {
    try {
      await axios.put(
        `http://localhost:5000/report/${id}`,
        {
          adminNote: notes[id] || "",
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert("Report resolved");
      fetchReports();
    } catch (err) {
      console.log(err);
    }
  };

  const handleBlock = async (userId) => {
    try {
      await axios.post(
        "http://localhost:5000/admin/block-user",
        { userId },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("User blocked/unblocked");
      fetchReports();
    } catch (err) {
      console.log(err);
    }
  };

  const handleRefund = async (orderId) => {
    try {
      await axios.post(
        "http://localhost:5000/order/admin-refund",
        {
          orderId,
          reason: "Admin approved client dispute refund",
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert("Refund successful");
      fetchReports();
    } catch (err) {
      alert(err.response?.data?.message || "Refund failed");
      console.log(err);
    }
  };

  return (
    <AdminLayout>
      <div className="adminReportsPage">
        <h1 className="adminTitle">Reports</h1>

        {reports.length === 0 ? (
          <p className="emptyText">No reports yet</p>
        ) : (
          <div className="reportsGrid">
            {reports.map((r) => (
              <div key={r._id} className="reportCard">
                <div className="reportTop">
                  <div>
                    <p>
                      <b>Reporter:</b>{" "}
                      <span
                        className="adminLink"
                        onClick={() =>
                          window.open(`/profile/${r.reporter?._id}`, "_blank")
                        }
                      >
                        {r.reporter?.name}
                      </span>
                    </p>

                    <p>
                      <b>Reported User:</b>{" "}
                      <span
                        className="adminLink"
                        onClick={() =>
                          window.open(
                            `/profile/${r.reportedUser?._id}`,
                            "_blank"
                          )
                        }
                      >
                        {r.reportedUser?.name}
                      </span>
                    </p>
                  </div>

                  <span
                    className={`statusBadge ${
                      r.status === "Resolved" ? "resolved" : "pending"
                    }`}
                  >
                    {r.status}
                  </span>
                </div>

                {r.order && (
                  <div className="orderBox">
                    <p>
                      <b>Order:</b>{" "}
                      <span
                        className="adminLink"
                        onClick={() =>
                          window.open(`/order/${r.order._id}`, "_blank")
                        }
                      >
                        View Order Details
                      </span>
                    </p>

                    <p><b>Title:</b> {r.order.title}</p>
                    <p><b>Status:</b> {r.order.status}</p>
                    <p><b>Escrow:</b> {r.order.escrowStatus}</p>
                    <p><b>Price:</b> ₹{r.order.price}</p>
                  </div>
                )}

                <div className="messageBox">
                  <p><b>Reason:</b> {r.reason}</p>
                  <p><b>Message:</b> {r.message || "No message"}</p>

                  {r.adminNote && (
                    <p className="adminNoteText">
                      <b>Admin Note:</b> {r.adminNote}
                    </p>
                  )}
                </div>

                {r.status !== "Resolved" && (
                  <textarea
                    className="noteInput"
                    placeholder="Admin note..."
                    value={notes[r._id] || ""}
                    onChange={(e) =>
                      setNotes({
                        ...notes,
                        [r._id]: e.target.value,
                      })
                    }
                  />
                )}

                <div className="actionRow">
                  {r.status !== "Resolved" && (
                    <button
                      className="resolveBtn"
                      onClick={() => handleResolve(r._id)}
                    >
                      Resolve
                    </button>
                  )}

                  <button
                    className="blockBtn"
                    onClick={() => handleBlock(r.reportedUser._id)}
                  >
                    Block User
                  </button>

                  {r.order?.escrowStatus === "Held" &&
                    r.status !== "Resolved" && (
                      <button
                        className="refundBtn"
                        onClick={() => handleRefund(r.order._id)}
                      >
                        Refund Client
                      </button>
                    )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        .adminReportsPage {
          padding: 24px;
          background: #f8fafc;
          min-height: 100vh;
        }

        .adminTitle {
          font-size: 28px;
          font-weight: 700;
          margin-bottom: 22px;
        }

        .emptyText {
          color: #6b7280;
        }

        .reportsGrid {
          display: grid;
          gap: 18px;
        }

        .reportCard {
          background: #fff;
          padding: 20px;
          border-radius: 16px;
          box-shadow: 0 2px 12px rgba(0,0,0,0.06);
        }

        .reportTop {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 12px;
          margin-bottom: 16px;
        }

        .statusBadge {
          padding: 6px 12px;
          border-radius: 999px;
          font-size: 13px;
          font-weight: 600;
        }

        .statusBadge.pending {
          background: #fef3c7;
        }

        .statusBadge.resolved {
          background: #dcfce7;
        }

        .adminLink {
          color: #2563eb;
          cursor: pointer;
          text-decoration: underline;
        }

        .orderBox {
          background: #f9fafb;
          padding: 14px;
          border-radius: 12px;
          margin-bottom: 14px;
        }

        .messageBox {
          background: #f9fafb;
          padding: 14px;
          border-radius: 12px;
          margin-bottom: 14px;
        }

        .adminNoteText {
          margin-top: 8px;
          color: #374151;
        }

        .noteInput {
          width: 100%;
          min-height: 80px;
          border: 1px solid #d1d5db;
          border-radius: 10px;
          padding: 10px;
          margin-bottom: 14px;
          resize: vertical;
          outline: none;
        }

        .actionRow {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .resolveBtn,
        .blockBtn,
        .refundBtn {
          border: none;
          padding: 10px 14px;
          border-radius: 10px;
          cursor: pointer;
          font-weight: 600;
        }

        .resolveBtn {
          background: #22c55e;
          color: white;
        }

        .blockBtn {
          background: #ef4444;
          color: white;
        }

        .refundBtn {
          background: #f59e0b;
          color: white;
        }

        @media (max-width: 700px) {
          .reportTop {
            flex-direction: column;
          }

          .actionRow {
            flex-direction: column;
          }

          .resolveBtn,
          .blockBtn,
          .refundBtn {
            width: 100%;
          }
        }
      `}</style>
    </AdminLayout>
  );
}