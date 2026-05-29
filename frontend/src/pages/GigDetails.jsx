import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import "../styles/gigDetails.css";

function GigDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const fromProfile = location.state?.fromProfile;

  const [errors, setErrors] = useState({});

  const [gig, setGig] = useState(null);
  const [reviews, setReviews] = useState([]);

  const [isEditing, setIsEditing] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
    whyChooseMe: "",
    skills: "",
    duration: "",
    ExperienceLevel: "",
  });

  const [newImage, setNewImage] = useState(null);
  const [wishlist, setWishlist] = useState(false);
  const [avgRating, setAvgRating] = useState(0);

  const role = localStorage.getItem("role");
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    fetchGig();
  }, []);

  useEffect(() => {
  if (gig) {
    let parsedSkills = "";

    if (Array.isArray(gig.skills)) {
      parsedSkills = gig.skills.join(", ");
    } else if (typeof gig.skills === "string") {
      try {
        const arr = JSON.parse(gig.skills);
        parsedSkills = Array.isArray(arr)
          ? arr.join(", ")
          : gig.skills;
      } catch {
        parsedSkills = gig.skills;
      }
    }

    setForm({
      title: gig.title || "",
      description: gig.description || "",
      price: gig.price || "",
      category: gig.category || "",
      whyChooseMe: gig.whyChooseMe || "",
      skills: parsedSkills,
      duration: gig.duration || "",
      ExperienceLevel: gig.ExperienceLevel || "",
    });

    fetchReviews(gig.user?._id);
  }
}, [gig]);

  useEffect(() => {
    if (reviews.length > 0) {
      const avg =
        reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

      setAvgRating(avg.toFixed(1));
    } else {
      setAvgRating(0);
    }
  }, [reviews]);

  const fetchGig = async () => {
    const res = await axios.get(`http://localhost:5000/gig/${id}`);
    setGig(res.data);

    const token = localStorage.getItem("token");

    if (token) {
      const wl = await axios.get("http://localhost:5000/wishlist", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const exists = wl.data.some(
        (item) => item.gig?._id === res.data._id
      );

      setWishlist(exists);
    }
  };

  const fetchReviews = async (userId) => {
    const res = await axios.get(`http://localhost:5000/review/${userId}`);
    setReviews(res.data);
  };

  const handleOrder = async () => {
    const token = localStorage.getItem("token");

    if (!token) return alert("Login first ❌");

    const res = await axios.post(
      "http://localhost:5000/order/create",
      { gigId: gig._id },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    alert(res.data.message);
  };

  const toggleWishlist = async () => {
    const token = localStorage.getItem("token");

    if (!token) return alert("Login first ❌");

    await axios.post(
      "http://localhost:5000/wishlist/toggle",
      { type: "gig", gigId: gig._id },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    setWishlist(!wishlist);
  };



  const validateForm = () => {
  const newErrors = {};

  if (!form.title.trim()) {
    newErrors.title = "Title is required";
  } else if (form.title.trim().length < 5) {
    newErrors.title = "Title must be at least 5 characters";
  }

  if (!form.description.trim()) {
    newErrors.description = "Description is required";
  } else if (form.description.trim().length < 20) {
    newErrors.description = "Description must be at least 20 characters";
  }

  if (!form.price) {
    newErrors.price = "Price is required";
  } else if (isNaN(form.price) || Number(form.price) <= 0) {
    newErrors.price = "Enter a valid price";
  }

  if (!form.category.trim()) {
    newErrors.category = "Category is required";
  }

  if (!form.duration.trim()) {
    newErrors.duration = "Duration is required";
  }

  if (!form.skills.trim()) {
    newErrors.skills = "At least one skill is required";
  }

  if (!form.ExperienceLevel.trim()) {
    newErrors.ExperienceLevel = "Experience level is required";
  }

  if (
    form.whyChooseMe &&
    form.whyChooseMe.trim().length > 200
  ) {
    newErrors.whyChooseMe =
      "Why choose me cannot exceed 200 characters";
  }

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
};



  const handleUpdate = async () => {
  const token = localStorage.getItem("token");

  if (!validateForm()) return;

  const formData = new FormData();

  Object.keys(form).forEach((key) => {
    if (key === "skills") {
      const cleanedSkills = form.skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      formData.append("skills", JSON.stringify(cleanedSkills));
    } else {
      formData.append(key, form[key]);
    }
  });

  if (newImage) {
    formData.append("gigImage", newImage);
  }

  await axios.put(
    `http://localhost:5000/gig/update/${id}`,
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    }
  );

  alert("Updated ");
  setIsEditing(false);
  fetchGig();
};

  const handleDelete = async () => {
    const token = localStorage.getItem("token");

    if (!window.confirm("Delete this gig?")) return;

    await axios.delete(
      `http://localhost:5000/gig/delete/${id}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    navigate("/profile/" + userId);
  };

  if (!gig) return <p>Loading...</p>;

  return (
    <div className="gig-page">
      <div className="gig-top">
        {/* LEFT */}
        <div className="gig-card">
          {isEditing ? (
            <div className="edit-form">
              {gig.gigImage && (
                <img
                  src={`http://localhost:5000/uploads/${gig.gigImage}`}
                  className="gig-main-image"
                  alt={gig.title}
                />
              )}

              <input
                type="file"
                onChange={(e) => setNewImage(e.target.files[0])}
              />
              

              <input
                value={form.title}
                placeholder="Title"
                onChange={(e) =>
                  setForm({ ...form, title: e.target.value })
                }
              />
              {errors.title && <p className="input-error">{errors.title}</p>}

              <textarea
                value={form.description}
                placeholder="Description"
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />
              {errors.description && <p className="input-error">{errors.description}</p>}

              <input
                value={form.price}
                placeholder="Price"
                onChange={(e) =>
                  setForm({ ...form, price: e.target.value })
                }
              />
              {errors.price && <p className="input-error">{errors.price}</p>}

              <input
                value={form.category}
                placeholder="Category"
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value })
                }
              />
              {errors.category && <p className="input-error">{errors.category}</p>}

              <input
                value={form.duration}
                placeholder="Duration"
                onChange={(e) =>
                  setForm({ ...form, duration: e.target.value })
                }
              />
              {errors.duration && <p className="input-error">{errors.duration}</p>}

              <input
                value={form.skills}
                placeholder="Skills (comma separated)"
                onChange={(e) =>
                  setForm({ ...form, skills: e.target.value })
                }
              />
              {errors.skills && <p className="input-error">{errors.skills}</p>}

              <input
                value={form.ExperienceLevel}
                placeholder="Experience Level"
                onChange={(e) =>
                  setForm({
                    ...form,
                    ExperienceLevel: e.target.value,
                  })
                }
              />
              {errors.ExperienceLevel && <p className="input-error">{errors.ExperienceLevel}</p>}

              <textarea
                value={form.whyChooseMe}
                placeholder="Why choose me"
                onChange={(e) =>
                  setForm({ ...form, whyChooseMe: e.target.value })
                }
              />
              {errors.whyChooseMe && <p className="input-error">{errors.whyChooseMe}</p>}

              <div className="gig-actions">
                <button onClick={handleUpdate}>Save</button>
                <button onClick={() => setIsEditing(false)}>
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              {gig.gigImage && (
                <img
                  src={`http://localhost:5000/uploads/${gig.gigImage}`}
                  className="gig-main-image"
                  alt={gig.title}
                />
              )}

              <h1 className="gig-title">{gig.title}</h1>

              <div className="gig-rating-row">
                <span className="gig-stars">⭐ {avgRating}</span>
                <span className="gig-review-count">
                  ({reviews.length} reviews)
                </span>
              </div>

              {!fromProfile && gig.user?._id !== userId && (
                <div
                  className="freelancer-box"
                  onClick={() => navigate(`/profile/${gig.user._id}`)}
                >
                  <img
                    src={
                      gig.user?.profilePic
                        ? `http://localhost:5000/uploads/${gig.user.profilePic}`
                        : "https://i.pravatar.cc/150"
                    }
                    className="freelancer-img"
                    alt={gig.user?.name}
                  />

                  <div>
                    <h4>{gig.user?.name}</h4>
                    <small>View Profile</small>
                  </div>
                </div>
              )}

              <p className="gig-desc">{gig.description}</p>

              <div className="gig-info-grid">
                <div className="gig-info-item">
                  <span className="gig-info-label">Category</span>
                  <span>{gig.category}</span>
                </div>

                <div className="gig-info-item">
                  <span className="gig-info-label">Delivery</span>
                  <span>{gig.duration || "Not specified"}</span>
                </div>

                <div className="gig-info-item">
                  <span className="gig-info-label">Experience</span>
                  <span>{gig.ExperienceLevel || "Not specified"}</span>
                </div>

                <div className="gig-info-item">
                  <span className="gig-info-label">Posted</span>
                  <span>
                    {new Date(gig.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>

              {gig.whyChooseMe && (
                <div className="why-box">
                  <h3>Why Choose Me</h3>
                  <p>{gig.whyChooseMe}</p>
                </div>
              )}

              {gig.skills && gig.skills.length > 0 && (
                <div className="skills">
                  {gig.skills.map((s, i) => (
                    <span key={i} className="skill-tag">
                      {s}
                    </span>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {/* RIGHT */}
        <div className="order-card">
          <p className="gig-price">₹{gig.price}</p>

          <div className="order-meta">
            <p>Delivery: {gig.duration || "N/A"}</p>
            <p>Level: {gig.ExperienceLevel || "N/A"}</p>
          </div>

          {role === "client" && (
            <>
              <button className="order-btn" onClick={handleOrder}>
                Order Now
              </button>

              <button
                onClick={toggleWishlist}
                className={`wishlist-btn ${wishlist ? "active" : ""}`}
              >
                {wishlist ? "❤️ Remove" : "🤍 Wishlist"}
              </button>
            </>
          )}

          {role === "freelancer" && gig.user?._id === userId && (
            <>
              <button onClick={() => setIsEditing(true)}>Edit</button>
              <button className="delete-btn" onClick={handleDelete}>
                Delete
              </button>
            </>
          )}
        </div>
      </div>

      {/* REVIEWS */}
      <div className="reviews-box">
        <h3>Reviews ⭐</h3>

        {reviews.length === 0 ? (
          <p>No reviews</p>
        ) : (
          reviews.map((r) => (
            <div key={r._id} className="review-card">
              <p>
                <b>{r.reviewer?.name}</b>
              </p>
              <p>{"⭐".repeat(r.rating)}</p>
              <p>{r.comment}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default GigDetails;