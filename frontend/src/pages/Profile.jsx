import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import "../styles/profilePremium.css";
// import "../styles/card.css";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Profile() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [user, setUser] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [gigs, setGigs] = useState([]);
  const [jobs, setJobs] = useState([]);

  

  const [activeTab, setActiveTab] = useState("overview");
  const [edit, setEdit] = useState(false);

  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState("");
  const [password, setPassword] = useState("");

  const [bio, setBio] = useState("");
  const [skills, setSkills] = useState("");
  const [country, setCountry] = useState("");
  const [company, setCompany] = useState("");

  const [reports, setReports] = useState([]);

  const [errors, setErrors] = useState({});

  const currentUserId = localStorage.getItem("userId");
  const isMyProfile = user && user._id === currentUserId;

  const role = localStorage.getItem("role");
const token = localStorage.getItem("token");

  useEffect(() => {
    fetchProfile();
  }, [id]);

  const fetchProfile = async () => {
  try {
    const res = await axios.get(
      `http://localhost:5000/user/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const u = res.data.user;

    setUser(u);
    setReviews(res.data.reviews);
    setGigs(res.data.gigs);
    setJobs(res.data.jobs || []);
    setReports(res.data.reports || []);

   
    setName(u.name || "");
    setEmail(u.email || "");
    setPhone(u.phone || "");
    setDob(u.dob ? u.dob.split("T")[0] : "");
    setBio(u.bio || "");
    setSkills(u.skills?.join(", ") || "");
    setCountry(u.country || "");
    setCompany(u.company || "");

  } catch (err) {
    console.log(err);
  }
};

  
  const avgRating =
    reviews.length > 0
      ? (
          reviews.reduce((sum, r) => sum + r.rating, 0) /
          reviews.length
        ).toFixed(1)
      : 0;

    const validateProfile = () => {
  const newErrors = {};

  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const trimmedPhone = phone.trim();
  // const trimmedBio = bio.trim();
  const trimmedSkills = skills.trim();
  const trimmedCountry = country.trim();
  const trimmedCompany = company.trim();


  // NAME
  if (!trimmedName) {
    newErrors.name = "Name is required";
  } else if (trimmedName.length < 3) {
    newErrors.name = "Name must be at least 3 characters";
  } else if (trimmedName.length > 30) {
    newErrors.name = "Name cannot exceed 30 characters";
  } else if (!/^[A-Za-z ]+$/.test(trimmedName)) {
    newErrors.name = "Name can contain only letters and spaces";
  }

  // EMAIL
  if (!trimmedEmail) {
    newErrors.email = "Email is required";
  } else if (
    !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/.test(trimmedEmail)
  ) {
    newErrors.email = "Enter a valid email address";
  }

  // PHONE
  if (!trimmedPhone) {
    newErrors.phone = "Phone number is required";
  } else if (!/^[6-9][0-9]{9}$/.test(trimmedPhone)) {
    newErrors.phone = "Enter a valid 10-digit Indian phone number";
  }

  // DOB
  if (!dob) {
    newErrors.dob = "Date of birth is required";
  } else {
    const selectedDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - selectedDate.getFullYear();
    const monthDiff = today.getMonth() - selectedDate.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < selectedDate.getDate())
    ) {
      age--;
    }

    if (age < 18) {
      newErrors.dob = "You must be at least 18 years old";
    }
  }

  // // BIO
  // if (!trimmedBio) {
  //   newErrors.bio = "Bio is required";
  // } else if (trimmedBio.length < 20) {
  //   newErrors.bio = "Bio must be at least 20 characters";
  // } else if (trimmedBio.length > 250) {
  //   newErrors.bio = "Bio cannot exceed 250 characters";
  // }

  // FREELANCER SKILLS
  if (user.role === "freelancer") {
    if (!trimmedSkills) {
      newErrors.skills = "Skills are required";
    } else {
      const skillArray = trimmedSkills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      if (skillArray.length < 2) {
        newErrors.skills = "Enter at least 2 skills";
      }
    }
  }

  // CLIENT COMPANY
  if (user.role === "client") {
    if (!trimmedCompany) {
      newErrors.company = "Company is required";
    } else if (trimmedCompany.length < 2) {
      newErrors.company = "Company name is too short";
    }
  }

  // COUNTRY
  if (!trimmedCountry) {
    newErrors.country = "Country is required";
  } else if (!/^[A-Za-z ]+$/.test(trimmedCountry)) {
    newErrors.country = "Country can contain only letters";
  }

 
 

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};

  //  UPDATE PROFILE
  const handleUpdate = async () => {
  if (!validateProfile()) return;

  try {
      const token = localStorage.getItem("token");

      await axios.put(
        "http://localhost:5000/user/update",
        {
          name,
          email,
          phone,
          dob,
          password,
          bio,
          skills,
          country,
          company,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Profile updated ✅");
      setEdit(false);
      fetchProfile();

    } catch (err) {
      console.log(err);
      alert("Update failed ❌");
    }
  };

  
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("profilePic", file);

    try {
      const token = localStorage.getItem("token");

      await axios.put(
        "http://localhost:5000/user/upload-profile-pic",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Image updated ✅");
      fetchProfile();

    } catch (err) {
      console.log(err);
      alert("Upload failed ❌");
    }
  };

  const handleLogout = () => {
  localStorage.clear();
  setUser(null); 
  navigate("/");
};


const handleBlock = async () => {
  try {
    await axios.put(
      "http://localhost:5000/admin/block-user",
      { userId: user._id },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    alert("User updated");
    fetchProfile(); 

  } catch (err) {
    console.log(err);
  }
};



  if (!user) return <p>Loading...</p>;

  return (
    <div className="profile-container">

      {/* ===== BANNER ===== */}
      <div className="profile-banner"></div>

      {/* ===== PROFILE BOX ===== */}
      <div className="profile-box">

        {/* IMAGE */}
       <div className="profile-img-wrapper">
  <img
    src={
      user.profilePic
        ? `http://localhost:5000/uploads/${user.profilePic}`
        : "/default.png"
    }
    className="profile-img-large"
  />

  {isMyProfile && (
    <label className="upload-overlay">
      Change Photo
      <input
        type="file"
        onChange={handleImageUpload}
        hidden
      />
    </label>
  )}
</div>

        
        <div className="profile-info">
          <h2>{user.name}</h2>
          <p>⭐ {avgRating} ({reviews.length} reviews)</p>
          <p>{bio || "No bio added"}</p>
          <p>{country || "Not specified"}</p>

          {user.role === "client" && (
            <p><b>Company:</b> {company || "Not specified"}</p>
          )}

          {role === "admin" && (
            <p>
             Status:{" "}
             {user.isBlocked ? "🚫 Blocked" : "✅ Active"}
           </p>
          )}

          <div className="profile-actions">

            {!isMyProfile && (
              <button
                className="message-btn"
                onClick={() => navigate(`/chat/${user._id}`)}
              >
                💬 Message
              </button>
            )}

            {role === "admin" && (
  <button
    onClick={() => navigate(`/admin/user-orders/${user._id}`)}
  >
     View Orders
  </button>
)}

            {isMyProfile && (
              <>
              
                <button
                  className="edit-btn"
                  onClick={() => setEdit(!edit)}
                >
                  {edit ? "Cancel" : "Edit Profile"}
                </button>

                <button onClick={handleLogout}>
                  🚪 Logout
                </button>
              </>
            )}


            {role === "admin" && (
                  <button
                    style={{
                     background: "red",
                     color: "#fff",
                     padding: "8px",
                     border: "none",
                     cursor: "pointer",
                  }}
                 onClick={handleBlock}
                 >
                 {user.isBlocked ? "Unblock User" : "Block User"}
             </button>
            )}

          </div>
        </div>
      </div>

      {/* ===== EDIT FORM ===== */}
      {edit && (
  <div className="edit-box">
    <input
      value={name}
      onChange={(e) => setName(e.target.value)}
      placeholder="Name"
    />
    {errors.name && <p className="field-error">{errors.name}</p>}

    <input
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      placeholder="Email"
    />
    {errors.email && <p className="field-error">{errors.email}</p>}

    <input
      value={phone}
      onChange={(e) => setPhone(e.target.value)}
      placeholder="Phone"
    />
    {errors.phone && <p className="field-error">{errors.phone}</p>}

   <input
  type="date"
  value={dob}
  onChange={(e) => setDob(e.target.value)}
/>
{errors.dob && <p className="field-error">{errors.dob}</p>}

    <textarea
      value={bio}
      onChange={(e) => setBio(e.target.value)}
      placeholder="Bio"
    />
    {errors.bio && <p className="field-error">{errors.bio}</p>}

    {user.role === "freelancer" && (
      <>
        <input
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
          placeholder="Skills (comma separated)"
        />
        {errors.skills && (
          <p className="field-error">{errors.skills}</p>
        )}
      </>
    )}

    {user.role === "client" && (
      <>
        <input
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder="Company"
        />
        {errors.company && (
          <p className="field-error">{errors.company}</p>
        )}
      </>
    )}

    <input
      value={country}
      onChange={(e) => setCountry(e.target.value)}
      placeholder="Country"
    />
    {errors.country && (
      <p className="field-error">{errors.country}</p>
    )}

    {/* <input
      type="password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      placeholder="New Password (optional)"
    />
    {errors.password && (
      <p className="field-error">{errors.password}</p>
    )} */}

    <button onClick={handleUpdate}>Save</button>
  </div>
)}

      {/* ===== TABS ===== */}
      <div className="tabs">
        <button className={activeTab === "overview" ? "active" : ""} onClick={() => setActiveTab("overview")}>
          Overview
        </button>

        {user.role === "freelancer" && (
          <button className={activeTab === "gigs" ? "active" : ""} onClick={() => setActiveTab("gigs")}>
            Gigs
          </button>
        )}

        {user.role === "client" && (
          <button className={activeTab === "jobs" ? "active" : ""} onClick={() => setActiveTab("jobs")}>
            Jobs
          </button>
        )}

        <button className={activeTab === "reviews" ? "active" : ""} onClick={() => setActiveTab("reviews")}>
          Reviews
        </button>


        {role === "admin" && (
           <button
              className={activeTab === "reports" ? "active" : ""}
              onClick={() => setActiveTab("reports")}
            >
             Reports
          </button>
        )}
      </div>

      {/* ===== CONTENT ===== */}
      <div className="section">

        {activeTab === "overview" && (
          <>
            {user.role === "freelancer" && (
              <>
                <h3>Skills</h3>
                {user.skills?.map((s, i) => (
                  <span key={i} className="skill-tag">{s}</span>
                ))}
              </>
            )}

            {user.role === "client" && (
              <>
                <h3>About Client</h3>
                <p><b>Company:</b> {company}</p>
              </>
            )}
          </>
        )}

        {activeTab === "gigs" && (
  <div className="card-container">
    {gigs.map((g) => (
      <div
        className="f-card"
        key={g._id}
        onClick={() =>
          navigate(`/gig/${g._id}`, { state: { fromProfile: true } })
        }
      >
        <img
          src={
            g.gigImage
              ? `http://localhost:5000/uploads/${g.gigImage}`
              : "/default.png"
          }
          className="card-img"
          alt={g.title}
        />

        <div className="f-card-body">
          <h3>{g.title}</h3>
          <p>{g.description?.slice(0, 80)}</p>
          <p>₹{g.price}</p>
        </div>
      </div>
    ))}
  </div>
)}


        {activeTab === "jobs" && (
          <div className="card-container">
            {jobs.map((j) => (
              <div className="f-card" key={j._id} onClick={() =>
                navigate(`/job/${j._id}`, { state: { fromProfile: true } })}>
                <img src="/default.png" className="card-img" />
                <div className="f-card-body">
                  <h3>{j.title}</h3>
                  <p>{j.description?.slice(0, 80)}</p>
                  <p>₹{j.budget}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "reviews" &&
          reviews.map((r) => (
            <div key={r._id} className="review-box">
              <p><b>{r.reviewer?.name}</b></p>
              <p>⭐ {r.rating}</p>
              <p>{r.comment}</p>
            </div>
          ))}



  {activeTab === "reports" && role === "admin" && (
  <div>
    <h3>🚩 Reports</h3>

    {reports.length === 0 && <p>No reports</p>}

    {reports.map((r) => (
      <div key={r._id} className="review-box">
        <p><b>Reporter:</b> {r.reporter?.name}</p>
        <p><b>Reason:</b> {r.reason}</p>
        <p><b>Message:</b> {r.message || "No message"}</p>

        <p>
          <b>Status:</b>{" "}
          <span style={{
            color: r.status === "Resolved" ? "green" : "red"
          }}>
            {r.status}
          </span>
        </p>
      </div>
    ))}
  </div>
)}
      </div>
    </div>
  );
}

export default Profile;