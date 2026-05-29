import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../utils/axiosInstance";

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchNotifications();
  }, []);


  const fetchNotifications = async () => {
    try {
      const res = await axios.get("/notifications", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setNotifications(res.data);
    } catch (err) {
      console.log(err);
    }
  };


  const handleClick = async (n) => {
    try {
      await axios.put(
        `/notifications/${n._id}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // 🔀 Navigation
      if (n.type === "application") {
        navigate(`/job/${n.targetId}?applicationId=${n.applicationId}`);
      } else if (n.type === "order") {
        navigate(`/order/${n.targetId}`);
      } else if (n.type === "job") {
        navigate(`/job/${n.targetId}`);
      }

      fetchNotifications();
    } catch (err) {
      console.log(err);
    }
  };


  const deleteNotification = async (id, e) => {
    e.stopPropagation();

    const confirmDelete = window.confirm("Delete this notification?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`/notifications/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      fetchNotifications();
    } catch (err) {
      console.log(err);
    }
  };


  const clearAll = async () => {
    const confirmClear = window.confirm("Clear all notifications?");
    if (!confirmClear) return;

    try {
      await axios.delete(`/notifications`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      fetchNotifications();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      {/* HEADER */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2>Notifications</h2>

        {notifications.length > 0 && (
          <button
            onClick={clearAll}
            style={{
              background: "red",
              color: "white",
              border: "none",
              padding: "6px 12px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
             Clear All
          </button>
        )}
      </div>

     
      {notifications.length === 0 ? (
        <p>No notifications</p>
      ) : (
        notifications.map((n) => (
          <div
            key={n._id}
            onClick={() => handleClick(n)}
            style={{
              border: "1px solid #ddd",
              margin: "10px 0",
              padding: "12px",
              cursor: "pointer",
              backgroundColor: n.isRead ? "#f9f9f9" : "#fff",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderRadius: "8px",
              transition: "0.2s",
            }}
          >
            {/* LEFT */}
            <div>
              <p
                style={{
                  margin: 0,
                  color: n.isRead ? "#333" : "red",
                  fontWeight: n.isRead ? "normal" : "bold",
                }}
              >
                {!n.isRead && <span style={{ color: "red" }}>● </span>}
                {n.message}
              </p>

              {n.isRead && (
                <span style={{ color: "green", fontSize: "12px" }}>
                  ✔ Read
                </span>
              )}
            </div>

            {/* DELETE BUTTON */}
            <button
              onClick={(e) => deleteNotification(n._id, e)}
              style={{
                background: "transparent",
                border: "none",
                color: "red",
                fontSize: "18px",
                cursor: "pointer",
              }}
              title="Delete"
            >
              🗑
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Notifications;