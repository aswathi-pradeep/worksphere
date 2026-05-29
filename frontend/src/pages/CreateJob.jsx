import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/form.css";

function CreateJob() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    skills: "",
    category: "",
    budget: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!form.title.trim()) return "Title is required";
    if (form.title.length < 5) return "Title must be at least 5 characters";

    if (!form.description.trim()) return "Description is required";
    if (form.description.length < 20)
      return "Description must be at least 20 characters";

    if (!form.skills.trim()) return "Skills are required";

    if (!form.category.trim()) return "Category is required";

    if (!form.budget || form.budget <= 0) return "Enter valid budget";

    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const err = validate();
    if (err) {
      setError(err);
      return;
    }

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/job/create",
        form,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert("Job posted successfully ✅");
      navigate("/client-dashboard");

    } catch (error) {
      console.log(error);
      alert("Error posting job");
    }
  };

  return (
    <div className="form-container">
      <div className="form-card">

        <h2>Post a Job</h2>

        {error && <p className="error">{error}</p>}

        <input
          name="title"
          placeholder="Job Title"
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Job Description"
          onChange={handleChange}
        />

        <input
          name="skills"
          placeholder="Skills (React, Node, MongoDB)"
          onChange={handleChange}
        />

        <input
          name="category"
          placeholder="Category"
          onChange={handleChange}
        />

        <input
          name="budget"
          type="number"
          placeholder="Budget"
          onChange={handleChange}
        />

        <button onClick={handleSubmit}>Post Job</button>

      </div>
    </div>
  );
}

export default CreateJob;