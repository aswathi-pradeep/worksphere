import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import "../styles/jobDetails.css";

function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const fromProfile = location.state?.fromProfile;

  const [job, setJob] = useState(null);
  const [applications, setApplications] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const [proposal, setProposal] = useState("");
  const [amount, setAmount] = useState("");

  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({});

  const [hasApplied, setHasApplied] = useState(false); // ✅ FIX

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const userId = localStorage.getItem("userId");

  // ================= INIT =================
  useEffect(() => {
    fetchJob();

    if (role === "freelancer") {
      checkIfApplied(); // ✅ FIX
    }
  }, []);

  useEffect(() => {
    if (job && role === "client") {
      fetchApplications();

      setForm({
        title: job.title,
        description: job.description,
        skills: job.skills?.join(", "),
        category: job.category,
        budget: job.budget,
        experienceLevel: job.experienceLevel,
        duration: job.duration,
      });
    }
  }, [job]);

  // ================= FETCH JOB =================
  const fetchJob = async () => {
    const res = await axios.get(
      `http://localhost:5000/job/${id}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    setJob(res.data);
  };

  // ================= CHECK IF APPLIED (FREELANCER) =================
  const checkIfApplied = async () => {
  try {
    const res = await axios.get(
      "http://localhost:5000/application/my",
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    console.log("MY APPLICATIONS:", res.data); // 👈 DEBUG

    const already = res.data.find(
      (app) => app.job?._id?.toString() === id.toString()
    );

    if (already) {
      setHasApplied(true);
    }

  } catch (err) {
    console.log(err);
  }
};

  // ================= APPLICATIONS (CLIENT) =================
  const fetchApplications = async () => {
    const res = await axios.get(
      `http://localhost:5000/application/job/${id}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    setApplications(res.data);
  };

  // ================= APPLY JOB =================
  const applyJob = async () => {
    try {
      await axios.post(
        "http://localhost:5000/application/apply",
        { jobId: id, proposal, amount },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert("Applied ✅");
      setShowModal(false);
      setProposal("");
      setAmount("");

      setHasApplied(true); // ✅ IMPORTANT

    } catch (err) {
      console.log(err.response?.data);
      alert(err.response?.data?.message || "Error applying");
    }
  };

  // ================= UPDATE JOB =================
  const handleUpdate = async () => {

    if (!form.title.trim()) {
  return alert("Title is required");
}

if (!form.description.trim()) {
  return alert("Description is required");
}

if (!form.budget || Number(form.budget) <= 0) {
  return alert("Enter a valid budget");
}

if (!form.category) {
  return alert("Please select a category");
}

if (!form.duration.trim()) {
  return alert("Duration is required");
}

if (!form.experienceLevel) {
  return alert("Please select experience level");
}

    await axios.put(
      `http://localhost:5000/job/update/${id}`,
      form,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    alert("Updated ✅");
    setIsEditing(false);
    fetchJob();
  };

  // ================= DELETE JOB =================
  const handleDelete = async () => {
    if (!window.confirm("Delete job?")) return;

    await axios.delete(
      `http://localhost:5000/job/delete/${id}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    alert("Deleted ✅");
    navigate("/my-jobs");
  };

  // ================= ACCEPT / REJECT =================
  const updateStatus = async (applicationId, status) => {
    await axios.put(
      "http://localhost:5000/application/status",
      { applicationId, status },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    fetchApplications();
  };

  if (!job) return <p>Loading...</p>;

  return (
    <div className="job-page">

      {/* ================= JOB CARD ================= */}
      <div className="job-card">

        {isEditing ? (
          <div className="edit-box">
            <h3>Edit Job</h3>

            <input
             placeholder="Enter job title (e.g. Build a React website)"
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
            />

            <textarea
            placeholder="Describe your job in detail..."
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />

            <input
              placeholder="Required Skills"
              value={form.skills}
              onChange={(e) =>
                setForm({ ...form, skills: e.target.value })
              }
            />

           <select
  value={form.category}
  onChange={(e) => setForm({ ...form, category: e.target.value })}
>
  <option value="">Select Category</option>
            <option value="Web Development">Web Development</option>
            <option value="UI/UX Design">UI/UX Design</option>
            <option value="App Development">App Development</option>
            <option value="Content Writing">Content Writing</option>
            <option value="Video Editing">Video Editing</option>
            <option value="Digital Marketing">Digital Marketing</option>
            <option value="Data Entry">Data Entry</option>
            <option value="SEO">SEO</option>
          </select>

            <input
              placeholder="Budget"
              type="number"
              value={form.budget}
              onChange={(e) =>
                setForm({ ...form, budget: e.target.value })
              }
            />

            <input
              placeholder="Experience Level"
              value={form.experienceLevel}
              onChange={(e) =>
                setForm({
                  ...form,
                  experienceLevel: e.target.value,
                })
              }
            />

            <input
              placeholder="Duration"
              value={form.duration}
              onChange={(e) =>
                setForm({
                  ...form,
                  duration: e.target.value,
                })
              }
            />

            <button onClick={handleUpdate}>Save</button>
            <button onClick={() => setIsEditing(false)}>Cancel</button>
          </div>
        ) : (
          <>
            <h2>{job.title}</h2>
            <p>{job.description}</p>

           <div className="job-meta-grid">
  <div className="meta-item">
    <span>Category</span>
    <strong>{job.category}</strong>
  </div>

  <div className="meta-item">
    <span>Budget</span>
    <strong>₹{job.budget}</strong>
  </div>

  <div className="meta-item">
    <span>Experience</span>
    <strong>{job.experienceLevel || "Not specified"}</strong>
  </div>

  <div className="meta-item">
    <span>Duration</span>
    <strong>{job.duration || "Not specified"}</strong>
  </div>

  <div className="meta-item">
    <span>Status</span>
    <strong>{job.isHired ? "Hired" : "Open"}</strong>
  </div>

  <div className="meta-item">
    <span>Posted</span>
    <strong>{new Date(job.createdAt).toLocaleDateString()}</strong>
  </div>
</div>

<div className="skills-box">
  <h4>Required Skills</h4>

  <div className="skills-list">
    {job.skills?.map((skill, index) => (
      <span key={index} className="skill-tag">
        {skill}
      </span>
    ))}
  </div>
</div>

            {!fromProfile && job.client?._id !== userId && (
              <div
                className="client-box"
                onClick={() =>
                  navigate(`/profile/${job.client._id}`)
                }
              >
                <img
                  src={
                    job.client?.profilePic
                      ? `http://localhost:5000/uploads/${job.client.profilePic}`
                      : "/default.png"
                  }
                  className="client-img"
                />
                <h4>{job.client?.name}</h4>
              </div>
            )}

            
            

            <div className="job-actions">

              {/* ✅ APPLY BUTTON FIXED */}
              {role === "freelancer" && (
                <button
                  onClick={() => setShowModal(true)}
                   disabled={hasApplied}
               >
                {hasApplied ? "Already Applied" : "Apply Now"}
            </button>
              )}

              {role === "client" && job.client?._id === userId && (
                <>
                  <button onClick={() => setIsEditing(true)}>Edit</button>
                  <button onClick={handleDelete}>Delete</button>
                </>
              )}

            </div>
          </>
        )}
      </div>


      {role === "client" && job.client?._id === userId && (
        <div className="applications">
          <h3>Applications</h3>

          {applications.map((app) => (
            <div key={app._id} className="app-card">

              <div
                onClick={() =>
                  navigate(`/profile/${app.freelancer?._id}`)
                }
              >
                <b>{app.freelancer?.name}</b>
              </div>

              <p>{app.proposal}</p>
              <p>₹{app.amount}</p>
              <p>Status: {app.status}</p>

              <button onClick={() => updateStatus(app._id, "accepted")}>
                Accept
              </button>

              <button onClick={() => updateStatus(app._id, "rejected")}>
                Reject
              </button>
            </div>
          ))}
        </div>
      )}


      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div
            className="modal-box"
            onClick={(e) => e.stopPropagation()}
          >
            <h2>Apply</h2>

            <textarea
              placeholder="Proposal"
              value={proposal}
              onChange={(e) => setProposal(e.target.value)}
            />

            <input
              type="number"
              placeholder="Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />

            <button onClick={applyJob}>Submit</button>
            <button onClick={() => setShowModal(false)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default JobDetails;