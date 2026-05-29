import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/MyJobs.css";

function MyJobs() {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get("http://localhost:5000/job/my", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setJobs(res.data || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="myjobs-page">
      <div className="myjobs-header">
        <h2> My Jobs</h2>
        <p>Manage your posted jobs and view applications</p>
      </div>

      {loading ? (
        <div className="myjobs-loader">Loading jobs...</div>
      ) : jobs.length === 0 ? (
        <div className="myjobs-empty">
          <h3>No jobs found</h3>
          <p>Create your first job to get started</p>
        </div>
      ) : (
        <div className="myjobs-grid">
          {jobs.map((job) => (
            <div
              key={job._id}
              className="myjobs-card"
              onClick={() => navigate(`/job/${job._id}`)}
            >
              <div className="myjobs-top">
                <h3>{job.title}</h3>
                <span className="myjobs-badge">
                  {job.category || "General"}
                </span>
              </div>

              <p className="myjobs-desc">
                {job.description?.length > 120
                  ? job.description.substring(0, 120) + "..."
                  : job.description}
              </p>

              <div className="myjobs-footer">
                <button
                  className="myjobs-btn myjobs-btn-secondary"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/applications/${job._id}`);
                  }}
                >
                  View Applications
                </button>

                <button
                  className="myjobs-btn myjobs-btn-primary"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/job/${job._id}`);
                  }}
                >
                  Open
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyJobs;
