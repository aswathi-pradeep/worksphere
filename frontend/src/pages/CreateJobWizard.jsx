import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/CreateJobWizard.css";

function CreateJobWizard() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    title: "",
    description: "",
    skills: "",
    category: "",
    budget: "",
    experienceLevel: "",
    duration: "",
  });

  const token = localStorage.getItem("token");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };



  const validateStep = () => {
    let err = {};

    if (step === 1) {
      if (!form.title || form.title.length < 5)
        err.title = "Title must be at least 5 characters";

      if (!form.description || form.description.length < 20)
        err.description = "Description must be at least 20 characters";
    }

    if (step === 2) {
      if (!form.skills) err.skills = "Skills are required";
      if (!form.category) err.category = "Please select category";
      if (!form.experienceLevel)
        err.experienceLevel = "Select experience level";
    }

    if (step === 3) {
      if (!form.budget || form.budget <= 0)
        err.budget = "Enter valid budget";

      if (!form.duration) err.duration = "Duration is required";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  // ================= NAVIGATION =================
  const nextStep = () => {
    if (validateStep()) setStep(step + 1);
  };

  const prevStep = () => setStep(step - 1);

  // ================= SUBMIT =================
  const handleSubmit = async () => {
    if (!validateStep()) return;

    try {
      await axios.post(
        "http://localhost:5000/job/create",
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Job posted successfully ");
      navigate("/client-dashboard");

    } catch (err) {
      console.log(err);
      alert("Error posting job ");
    }
  };

  return (
    <div className="wizard-container">

      {/* STEP INDICATOR */}
      <div className="steps">
        <div className={step >= 1 ? "active" : ""}>1. Basics</div>
        <div className={step >= 2 ? "active" : ""}>2. Details</div>
        <div className={step >= 3 ? "active" : ""}>3. Budget</div>
      </div>

      
      {step === 1 && (
        <div className="step-box">
          <h2>Job Basics</h2>

          <input
            name="title"
            placeholder="Job Title"
            value={form.title}
            onChange={handleChange}
          />
          <p className="error">{errors.title}</p>

          <textarea
            name="description"
            placeholder="Job Description"
            value={form.description}
            onChange={handleChange}
          />
          <p className="error">{errors.description}</p>

          <button onClick={nextStep}>Next</button>
        </div>
      )}

     
      {step === 2 && (
        <div className="step-box">
          <h2>Skills & Category</h2>

          <input
            name="skills"
            placeholder="Skills (React, Node, MongoDB)"
            value={form.skills}
            onChange={handleChange}
          />
          <p className="error">{errors.skills}</p>

          {/* CATEGORY SELECT */}
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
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
          <p className="error">{errors.category}</p>

          <input
            name="experienceLevel"
            placeholder="Experience Level (Beginner / Expert)"
            value={form.experienceLevel}
            onChange={handleChange}
          />
          <p className="error">{errors.experienceLevel}</p>

          <div className="btn-row">
            <button onClick={prevStep}>Back</button>
            <button onClick={nextStep}>Next</button>
          </div>
        </div>
      )}


      {step === 3 && (
        <div className="step-box">
          <h2>Budget & Duration</h2>

          <input
            name="budget"
            type="number"
            placeholder="Budget (₹)"
            value={form.budget}
            onChange={handleChange}
          />
          <p className="error">{errors.budget}</p>

          <input
            name="duration"
            placeholder="Duration (e.g. 2 weeks)"
            value={form.duration}
            onChange={handleChange}
          />
          <p className="error">{errors.duration}</p>

          <div className="btn-row">
            <button onClick={prevStep}>Back</button>
            <button onClick={handleSubmit} className="submit-btn">
              Post Job
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default CreateJobWizard;