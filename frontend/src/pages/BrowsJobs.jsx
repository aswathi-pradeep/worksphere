import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
// import "../styles/card.css";
import "../styles/browseJob.css"

function BrowseJobs() {
  const [jobs, setJobs] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const navigate = useNavigate();
  const location = useLocation();

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // ✅ SAFE CATEGORY HANDLE (prevents crash if null)
  const query = new URLSearchParams(location.search);
  const rawCategory = query.get("category");
  const category = rawCategory ? decodeURIComponent(rawCategory) : "";

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");

  useEffect(() => {
    fetchJobs();
    fetchWishlist();
  }, [location.search, search, sort]);


  const fetchJobs = async () => {
  try {
    let url = "http://localhost:5000/job/all?";

    if (category) url += `category=${encodeURIComponent(category)}&`;
    if (search) url += `search=${search}&`;
    if (sort) url += `sort=${sort}`;

    const res = await axios.get(url, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setJobs(res.data);
  } catch (err) {
    console.log(err);
  }
};


  const fetchWishlist = async () => {
    try {
      const res = await axios.get("http://localhost:5000/wishlist", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const ids = res.data
        .filter((i) => i.job)
        .map((i) => i.job._id);

      setWishlist(ids);
    } catch (err) {
      console.log(err);
    }
  };

  const toggleWishlist = async (jobId) => {
    await axios.post(
      "http://localhost:5000/wishlist/toggle",
      { type: "job", jobId },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    fetchWishlist();
  };

  return (
    <div className="browse-page">

      {/* 🔝 TOP BAR */}
      <div className="gigs-topbar">

        <input
          placeholder="Search jobs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="sort-select"
        >
          <option value="">Sort</option>
          <option value="newest">Newest</option>
          <option value="low">Low → High</option>
          <option value="high">High → Low</option>
        </select>

      </div>

      
      {category && (
        <h2 className="category-title">
          Category: {category}
        </h2>
      )}

      

      <div className="jobs-grid">

        {role === "freelancer" &&
          jobs.map((job) => (
            <div className="job-market-card" key={job._id}>
  <div
    className="heart"
    onClick={() => toggleWishlist(job._id)}
  >
    {wishlist.includes(job._id) ? "❤️" : "🤍"}
  </div>

  <div className="job-card-top">
    <img
      src={
        job.client?.profilePic
          ? `http://localhost:5000/uploads/${job.client.profilePic}`
          : "/default.png"
      }
      alt="client"
      className="client-avatar"
    />

    <div>
      <h4 className="client-name">
        {job.client?.name || "Client"}
      </h4>

      <span className="posted-time">
        {new Date(job.createdAt).toLocaleDateString()}
      </span>
    </div>
  </div>

  <h3 className="job-title">{job.title}</h3>

  <p className="job-desc">
    {job.description?.substring(0, 110)}...
  </p>

  <div className="job-meta">
    <span className="job-category">
      {job.category || "General"}
    </span>

    {job.experienceLevel && (
      <span className="job-level">
        {job.experienceLevel}
      </span>
    )}
  </div>

  <div className="job-footer">
    <div className="job-price">
      ₹{job.budget}
    </div>

    <button
      className="job-view-btn"
      onClick={() => navigate(`/job/${job._id}`)}
    >
      View Job
    </button>
  </div>
</div>
          ))}

      </div>

    </div>
  );
}

export default BrowseJobs;