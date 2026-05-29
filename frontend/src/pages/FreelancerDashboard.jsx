// import { useNavigate } from "react-router-dom";

// function FreelancerDashboard() {

//   const navigate=useNavigate();

//   return (
//     <div>
//       <h1>Freelancer Dashboard</h1>
//       <p>Browse jobs, place bids, manage work</p>
    
//       <button onClick={() => {
//              const userId = localStorage.getItem("userId");
//              navigate(`/profile/${userId}`);
//          }}>
//        👤 View Profile
//      </button>
//      <br /><br /><br />

//     <button onClick={() => navigate("/create-gig")}>
//        Create Gig
//     </button>
//       <br /><br /><br />

//       <button onClick={() => navigate("/jobs")}>
//           Browse Jobs
//       </button>
//        <br /><br /><br />
//        <button onClick={() => navigate("/gigs")}>
//         🎯 Browse Gigs
//       </button>

//       <br /><br />

//       <button onClick={() => navigate("/my-applications")}>
//         📩 My Applications
//       </button>
//    <br /><br />

//       <button onClick={() => navigate("/orders")}>
//           📦 My Orders
//       </button>

//       <button onClick={() => navigate("/notifications")}>
//   🔔 Notifications
// </button>

//  <button onClick={() => navigate("/myactivity")}>
//   🔔 MyActivity
// </button>

// {/* <p>💰 Wallet Balance: ₹{user.wallet}</p>
// <p>💸 Pending Earnings: ₹{order.freelancerEarningAmount}</p> */}



     
//     </div>
//   );
// }

// export default FreelancerDashboard;










import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import "../styles/freelancerDashboard.css";

export default function FreelancerDashboard() {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");
  const token = localStorage.getItem("token");

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [stats, setStats] = useState({
    earnings: 0,
    activeOrders: 0,
    applications: 0,
    completed: 0,
  });

  const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
    fetchJobs();
    fetchStats();
    fetchRecentOrders();
  }, []);

  // ================= FETCH JOBS =================
  const fetchJobs = async () => {
  try {
    const res = await axios.get(
      `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/job/all`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setJobs(Array.isArray(res.data) ? res.data : []);
  } catch (err) {
    console.log(err);
    setError("Failed to load jobs");
  } finally {
    setLoading(false);
  }
};

  const sortedJobs = [...jobs].reverse();

  // ================= FETCH RECENT ORDERS =================
  const fetchRecentOrders = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/order/my",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const orders = Array.isArray(res.data) ? res.data : [];

      // only freelancer orders
      const myOrders = orders.filter(
        (o) => o.freelancer?._id === userId
      );

      setRecentOrders(myOrders.slice(0, 6));
    } catch (err) {
      console.log(err);
      setRecentOrders([]);
    }
  };

  // ================= FETCH STATS =================
  const fetchStats = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/order/stats/freelancer`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setStats(res.data || {});
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="dashboard-container">

      {/* ================= HERO ================= */}
<div className="hero freelancer-hero">
  <div className="hero-center">

    <h1 className="hero-title">
      Build your freelance career 
    </h1>

    <p className="hero-subtext">
      Discover projects, connect with clients, and grow your income by working with real clients worldwide.
    </p>

    <div className="hero-buttons">
      <button onClick={() => navigate("/jobs")}>
        🔍 Browse Jobs
      </button>

      <button
        className="dark"
        onClick={() => navigate(`/profile/${userId}`)}
      >
        👤 Profile
      </button>

      <button onClick={() => navigate("/wallet")}>
        💰 Earnings
      </button>
    </div>

    <div className="hero-tip">
      <h3>Freelancer Tip 💡</h3>
      <p>
        Complete your profile and add skills to increase your chances of getting hired faster.
      </p>
    </div>

  </div>
</div>

      

      {/* ================= STATS ================= */}
      <section className="stats-bar">

        <div className="stat-card">
          💰 ₹{stats.earnings}
          <span>Total Earnings</span>
        </div>

        <div className="stat-card">
          📦 {stats.activeOrders}
          <span>Active Orders</span>
        </div>

        <div className="stat-card">
          📤 {stats.applications}
          <span>Applications</span>
        </div>

        <div className="stat-card">
          ⭐ {stats.completed}
          <span>Completed Jobs</span>
        </div>

      </section>

      {/* ================= CATEGORIES ================= */}
      <section className="section">
        <h2>Browse Jobs by Category</h2>

        <div className="category-grid">

          <div className="category-card"
            onClick={() => navigate("/jobs?category=Web Development")}>
            💻 Web Development
          </div>

          <div className="category-card"
            onClick={() => navigate("/jobs?category=UI/UX Design")}>
            🎨 UI/UX Design
          </div>

          <div className="category-card"
            onClick={() => navigate("/jobs?category=Data Entry")}>
            🧾 Data Entry
          </div>

          <div className="category-card"
            onClick={() => navigate("/jobs?category=Content Writing")}>
            ✍️ Content Writing
          </div>

          <div className="category-card"
            onClick={() => navigate("/jobs?category=Digital Marketing")}>
            📢 Digital Marketing
          </div>

          
          <div className="category-card"
            onClick={() => navigate("/jobs?category=App Development")}>
             App Development
          </div>

          
          <div className="category-card"
            onClick={() => navigate("/jobs?category=Video Editing")}>
             video Editing
          </div>
          
          <div className="category-card"
            onClick={() => navigate("/jobs?category=SEO")}>
            SEO
          </div>



          <div className="category-card"
            onClick={() => navigate("/jobs")}>
            🔎 View All Jobs
          </div>

        </div>
      </section>

      {/* ================= RECENT ORDERS ================= */}
      <section className="section">
        <h2>Recent Orders</h2>

        <p className="section-subtext">
          Track your latest work and stay updated with client activities.
        </p>

        <div className="orders-grid">
          {recentOrders.length === 0 ? (
            <p>No orders yet. Start applying to jobs 🚀</p>
          ) : (
            recentOrders.map((o) => (
  <div key={o._id} className="order-card">

    <h4>{o.gig?.title || o.job?.title || "Untitled"}</h4>

    <p>💰 ₹{o.price}</p>  

    <p>Status: <b>{o.status}</b></p>

    <p>Client: {o.client?.name}</p>

                <button onClick={() => navigate(`/order/${o._id}`)}>
                  View Details
                </button>

              </div>
            ))
          )}
        </div>

      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="info-section">

        <h2>How It Works ⚙️</h2>

        <ol>
          <li>🔍 Browse jobs or gigs</li>
          <li>📝 Send proposals to clients</li>
          <li>🤝 Get hired and start working</li>
          <li>📦 Deliver high-quality work</li>
          <li>💰 Receive secure payments</li>
        </ol>

      </section>

      {/* ================= GIG CTA ================= */}
      <section className="info-section ">

        <h2>Create Your Own Gig 💰</h2>

        <p>
          Don’t wait for clients — let clients come to you.
          Create gigs and start receiving direct orders instantly.
        </p>

        <button onClick={() => navigate("/create-gig")}>
          ➕ Create Gig
        </button>

      </section>

      {/* ================= LATEST JOBS ================= */}
      <section className="section">

        <h2>Latest Jobs</h2>

        {error && <p className="error">{error}</p>}

        {loading ? (
          <p>Loading jobs...</p>
        ) : sortedJobs.length === 0 ? (
          <p>No jobs available</p>
        ) : (
          <div className="gigs-grid">

            {sortedJobs.slice(0, 6).map((job) => (
              <div className="gig-card" key={job._id}>

                <h3>{job.title || "Untitled Job"}</h3>

                <p>
                  {job.description
                    ? job.description.substring(0, 80) + "..."
                    : "No description"}
                </p>

                <p className="category">
                  {job.category || "General"}
                </p>

                <p className="price">
                  ₹{job.budget || 0}
                </p>

                <button onClick={() => navigate(`/job/${job._id}`)}>
                  View Job
                </button>

              </div>
            ))}

          </div>
        )}

      </section>


      

    </div>
  );
}