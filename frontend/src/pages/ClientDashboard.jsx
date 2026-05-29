// import { useNavigate } from "react-router-dom";
// function ClientDashboard() {
//   const navigate=useNavigate();
//   return (
//     <div>
//       <h1>Client Dashboard</h1>
//       <p>Post jobs, view bids, manage freelancers</p>

//      <button onClick={() => {
//          const userId = localStorage.getItem("userId");
//          navigate(`/profile/${userId}`);
//          }}>
//         👤 View Profile
//      </button>
//       <br /><br />
//       <button onClick={() => navigate("/gigs")}>
//           Browse Gigs
//       </button>
//       <br /><br /><br />
//       <button onClick={() => navigate("/create-job")}>
//         Post Job
//      </button>
//       <br /><br /><br />
//        <button onClick={() => navigate("/my-jobs")}>
//         📂 My Jobs
//       </button>
      
//       <br /><br />

//       <button onClick={() => navigate("/orders")}>
//         📦 My Orders
//      </button>

//      <button onClick={() => navigate("/notifications")}>
//   🔔 Notifications
// </button>


//  <button onClick={() => navigate("/myactivity")}>
//   🔔 MyActivity
// </button>


     
      
//     </div>
//   );
// }

// export default ClientDashboard;






















import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/clientDashboard.css";

export default function ClientDashboard() {
  const navigate = useNavigate();
  const [gigs, setGigs] = useState([]);

  const [stats, setStats] = useState({
    totalSpent: 0,
    activeOrders: 0,
    completed: 0,
    jobsPosted: 0,
  });

    const [recentOrders, setRecentOrders] = useState([]);
    const token = localStorage.getItem("token");


  useEffect(() => {
    fetchGigs();
    fetchStats();
    fetchRecentOrders();

  }, []);

  const fetchGigs = async () => {
    try {
      const res = await axios.get("http://localhost:5000/gig/all");
      setGigs(res.data.slice(0, 3));
    } catch (err) {
      console.log(err);
    }
  };

  const fetchStats = async () => {
    try {
      const res = await axios.get("http://localhost:5000/client/stats", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setStats(res.data);
    } catch (err) {
      console.log(err);
    }
  };

   const fetchRecentOrders = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/client/recent-orders",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setRecentOrders(res.data.slice(0,3));
    } catch (err) {
      console.log(err);
    }
  };


  return (
    <div className="client-page">

      {/* HERO */}
      <div className="hero">
        <div>
          <h1>Hire the best freelancers for your project</h1>
          <p>Post jobs, browse gigs, and manage everything in one place</p>

          <div className="hero-buttons">
            <button onClick={() => navigate("/create-job")}>
              Post a Job
            </button>

            <button onClick={() => navigate("/gigs")} className="dark">
              Browse Gigs
            </button>
          </div>
        </div>
      </div>

      {/* STATS MINI SECTION */}
      <div className="mini-stats">
        <div>🚀 Fast Hiring</div>
        <div>🔒 Secure Payments</div>
        <div>⭐ Verified Freelancers</div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          💰 ₹{stats.totalSpent}
          <span>Total Spent</span>
        </div>

        <div className="stat-card">
          📦 {stats.activeOrders}
          <span>Active Orders</span>
        </div>

        <div className="stat-card">
          ✅ {stats.completed}
          <span>Completed</span>
        </div>

        <div className="stat-card">
          📌 {stats.jobsPosted}
          <span>Jobs Posted</span>
        </div>
      </div>



       <div className="section">
        <h2>Recent Orders</h2>

        {recentOrders.length === 0 ? (
          <p>No orders yet</p>
        ) : (
          <div className="orders-grid">
            {recentOrders.map((o) => (
              <div className="order-card" key={o._id}>
                <h4>{o.job?.title || "Untitled"}</h4>

                <p>💰 ₹{o.price}</p>

                <p>
                  Status: <b>{o.status}</b>
                </p>

                <p>Freelancer: {o.freelancer?.name}</p>

                <button onClick={() => navigate(`/order/${o._id}`)}>
                  View
                </button>
              </div>
            ))}
          </div>
        )}
      </div>


      {/* 🏷 GIG CATEGORIES */}
<div className="section">
  <h2>Explore Categories</h2>

  <div className="category-grid">

    <div
      className="category-card"
      onClick={() => navigate("/gigs?category=Web Development")}
    >
      💻 Web Development
    </div>

    <div
      className="category-card"
      onClick={() => navigate("/gigs?category=UI/UX Design")}
    >
      🎨 UI/UX Design
    </div>

    <div
      className="category-card"
      onClick={() => navigate("/gigs?category=App Development")}
    >
      📱 App Development
    </div>

    <div
      className="category-card"
      onClick={() => navigate("/gigs?category=Content Writing")}
    >
      ✍️ Content Writing
    </div>

    <div
      className="category-card"
      onClick={() => navigate("/gigs?category=Video Editing")}
    >
      🎬 Video Editing
    </div>

    <div
      className="category-card"
      onClick={() => navigate("/gigs?category=Digital Marketing")}
    >
      📢 Digital Marketing
    </div>

  </div>
</div>


<div className="section">
  <div className="sectionHeader">
    <div>
      <h2>Featured Gigs</h2>
      <p>Hand-picked services from top freelancers</p>
    </div>

    <button
      className="viewAllBtn"
      onClick={() => navigate("/gigs")}
    >
      View All
    </button>
  </div>

  <div className="gigs-grid">
    {gigs.map((gig) => (
      <div
        className="featuredGigCard"
        key={gig._id}
        onClick={() => navigate(`/gig/${gig._id}`)}
      >
        <div className="gigImageWrap">
          <img
            src={
              gig.images?.[0]
                ? `http://localhost:5000/uploads/${gig.images[0]}`
                : "/default.png"
            }
            alt={gig.title}
            className="gigImage"
          />

          <span className="gigCategory">
            {gig.category || "Freelance"}
          </span>
        </div>

        <div className="gigContent">
          <h3 className="gigTitle">{gig.title}</h3>

          <p className="gigDesc">
            {gig.description?.length > 90
              ? `${gig.description.substring(0, 90)}...`
              : gig.description}
          </p>

          <div className="gigMeta">
            <span>⏱ {gig.duration || "Flexible"}</span>
            <span>⭐ 4.8</span>
          </div>

          <div className="gigFooter">
            <div className="gigPrice">
              Starting at <strong>₹{gig.price}</strong>
            </div>

            <button
              className="gigViewBtn"
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/gig/${gig._id}`);
              }}
            >
              View
            </button>
          </div>
        </div>
      </div>
    ))}
  </div>
</div>

      {/* HOW IT WORKS */}
      <div className="how-section">
        <h2>How to Post a Job</h2>

        <p>
          Posting a job on WorkSphere is simple. Click on "Post a Job", enter your
          project title, description, budget, and required skills.
        </p>

        <p>
          Once posted, freelancers will start applying. You can review profiles,
          compare proposals, and select the best match for your work.
        </p>

        <p>
          After hiring, you can communicate directly, track progress, and release
          payment only when you are satisfied with the work.
        </p>

        <button onClick={() => navigate("/how-to-post-job")}>
          Learn Full Guide
        </button>
      </div>


      <div className="why-choose-section">

  <h2>Why Choose Us</h2>
  <p className="sub-text">
    We help clients hire faster, safer, and smarter with verified freelancers and a smooth workflow.
  </p>

  <div className="why-grid">

    <div className="why-card">
      <h3>⚡ Fast Hiring</h3>
      <p>
        Post your job in minutes and start receiving proposals instantly from skilled freelancers.
      </p>
    </div>

    <div className="why-card">
      <h3>🛡 Verified Freelancers</h3>
      <p>
        Work only with trusted and reviewed freelancers to ensure high-quality results.
      </p>
    </div>

    <div className="why-card">
      <h3>💬 Easy Communication</h3>
      <p>
        Chat directly with freelancers and manage everything in one place without confusion.
      </p>
    </div>

    <div className="why-card">
      <h3>💰 Budget Control</h3>
      <p>
        Set your own budget and only pay when you are satisfied with the work delivered.
      </p>
    </div>

    <div className="why-card">
      <h3>📊 Smart Management</h3>
      <p>
        Track your jobs, proposals, and orders with a simple and clean dashboard system.
      </p>
    </div>

    <div className="why-card">
      <h3>🔒 Secure Payments</h3>
      <p>
        Your payments are protected and only released after successful job completion.
      </p>
    </div>

  </div>

</div>

    </div>
  );
}