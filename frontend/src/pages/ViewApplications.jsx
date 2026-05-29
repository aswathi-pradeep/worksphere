import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function ViewApplications() {
  const { jobId } = useParams();
  const [apps, setApps] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchApps();
  }, []);

  const fetchApps = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        `http://localhost:5000/application/job/${jobId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setApps(res.data);
    } catch (err) {
      console.log(err);
      alert("Failed to load applications ❌");
    }
  };

  const handleStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        "http://localhost:5000/application/status",
        { applicationId: id, status },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert("Updated ✅");
      fetchApps();
    } catch (err) {
      console.log(err);
    }
  };

 
  const getColor = (status) => {
    if (status === "accepted") return "green";
    if (status === "rejected") return "red";
    return "orange";
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>📄 Applications</h2>

      {apps.length === 0 ? (
        <p>No applications yet</p>
      ) : (
        apps.map((app) => (
          <div
            key={app._id}
            style={{
              border: "1px solid #ddd",
              margin: "10px 0",
              padding: "15px",
              borderRadius: "10px",
              background: "#fafafa",
            }}
          >
            {/* USER INFO */}
            <div
              style={{ display: "flex", gap: "10px", cursor: "pointer" }}
              onClick={() => navigate(`/profile/${app.freelancer?._id}`)}
            >
              <img
                src={
                  app.freelancer?.profilePic
                    ? `http://localhost:5000/uploads/${app.freelancer.profilePic}`
                    : "/default.png"
                }
                width="50"
                style={{ borderRadius: "50%" }}
              />

              <div>
                <p style={{ margin: 0 }}>
                  <b>{app.freelancer?.name}</b>
                </p>
                <small>{app.freelancer?.email}</small>
              </div>
            </div>

            {/* PROPOSAL */}
            <p style={{ marginTop: "10px" }}>
              <b>Proposal:</b> {app.proposal}
            </p>

            {/* STATUS */}
            <p>
              <b>Status:</b>{" "}
              <span style={{ color: getColor(app.status) }}>
                {app.status}
              </span>
            </p>

            
            {app.status === "accepted" && app.order && (
              <button
                onClick={() => navigate(`/order/${app.order}`)}
                style={{
                  marginRight: "10px",
                  background: "black",
                  color: "white",
                  padding: "6px 12px",
                  borderRadius: "6px",
                }}
              >
                Go to Order
              </button>
            )}

            {/* ACTIONS */}
            {app.status === "pending" && (
              <div style={{ marginTop: "10px", display: "flex", gap: "10px" }}>
                <button
                  onClick={() => handleStatus(app._id, "accepted")}
                >
                  Accept
                </button>

                <button
                  onClick={() => handleStatus(app._id, "rejected")}
                >
                  Reject
                </button>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default ViewApplications;