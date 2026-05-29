import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function AcceptedApplication() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [app, setApp] = useState(null);

  const role = localStorage.getItem("role");

  useEffect(() => {
    fetchApplication();
  }, []);

  const fetchApplication = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        `http://localhost:5000/application/accepted/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setApp(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  if (!app) return <p>Loading...</p>;

  
  const person =
    role === "freelancer"
      ? app.job?.client
      : app.freelancer;

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "auto" }}>
      
      <h2>🎉 Application Accepted</h2>

      {/* ================= JOB INFO ================= */}
      <div style={{ borderBottom: "1px solid gray", paddingBottom: "10px" }}>
        <h3>{app.job?.title}</h3>
        <p>{app.job?.description}</p>
      </div>

      {/* ================= USER INFO ================= */}
      <div
        className="section-box client-box"
        onClick={() => navigate(`/profile/${person?._id}`)}
        style={{ cursor: "pointer", marginTop: "20px" }}
      >
        <img
          src={
            person?.profilePic
              ? `http://localhost:5000/uploads/${person.profilePic}`
              : "https://i.pravatar.cc/150"
          }
          alt="user"
          style={{
            width: "60px",
            height: "60px",
            borderRadius: "50%",
          }}
        />

        <div>
          <h4>{person?.name}</h4>
          <p>{person?.email}</p>
          <small>View Profile</small>
        </div>
      </div>

      {/* ================= PROPOSAL ================= */}
      <div style={{ marginTop: "20px" }}>
        <h3>Your Proposal</h3>
        <p>{app.proposal}</p>
        <p><b>Amount:</b> ₹{app.amount}</p>
      </div>

      {/* ================= ACTION BUTTONS ================= */}
      <div style={{ marginTop: "20px", display: "flex", gap: "10px" }}>

      
        <button
          onClick={() => navigate(`/chat/${person?._id}`)}
          style={{
            padding: "10px 20px",
            backgroundColor: "black",
            color: "white",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          💬 Message
        </button>


        {app.order && (
  <button
    onClick={() => navigate(`/order/${app.order}`)}
    style={{
      padding: "10px 20px",
      backgroundColor: "green",
      color: "white",
      borderRadius: "5px",
    }}
  >
     Go to Order
  </button>
)}

      </div>
    </div>
  );
}

export default AcceptedApplication;