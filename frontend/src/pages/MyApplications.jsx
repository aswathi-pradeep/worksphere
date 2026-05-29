import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function MyApplications() {
  const [apps, setApps] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchApps();
  }, []);

  const fetchApps = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/application/my",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setApps(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "auto" }}>
      <h2> My Applications</h2>

      {apps.length === 0 ? (
        <p>No applications yet</p>
      ) : (
        apps.map((app) => (
          <div
            key={app._id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              margin: "10px 0",
              borderRadius: "10px",
            }}
          >
            
            <h3>{app.job?.title}</h3>

           
            <p>{app.proposal}</p>

            
            <p>₹{app.amount}</p>

            
            <p>
              <b>Status:</b>{" "}
              <span>{app.status || "pending"}</span>
            </p>

            
            {app.status === "accepted" && app.order && (
              <button
                onClick={() => navigate(`/order/${app.order._id}`)}
              >
                 Go to Order
              </button>
            )}

            {app.status === "rejected" && (
              <span style={{ color: "red" }}>❌ Rejected</span>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default MyApplications;