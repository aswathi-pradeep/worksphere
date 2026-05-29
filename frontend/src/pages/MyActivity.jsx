import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function MyActivity() {
  const [activities, setActivities] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchActivities();
  }, []);

  const fetchActivities = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/activity",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setActivities(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  // ✅ CLICK HANDLER
  const handleClick = (a) => {
    console.log("Clicked:", a);

    if (!a.type || !a.targetId) {
      alert("No navigation data");
      return;
    }

    if (a.type === "order") {
      navigate(`/order/${a.targetId}`);
    } else if (a.type === "job") {
      navigate(`/job/${a.targetId}`);
    } else if (a.type === "profile") {
      navigate(`/profile/${a.targetId}`);
    } else if (a.type === "application") {
      navigate(`/application/${a.targetId}`);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Activity 📊</h2>

      {activities.length === 0 ? (
        <p>No activity yet</p>
      ) : (
        activities.map((a) => (
          <div
            key={a._id}
            onClick={() => handleClick(a)}
            style={{
              border: "1px solid gray",
              margin: "10px",
              padding: "10px",
              cursor: "pointer",
            }}
          >
            <p>{a.message}</p>
            <small>{a.type || "no type"}</small>
          </div>
        ))
      )}
    </div>
  );
}

export default MyActivity;