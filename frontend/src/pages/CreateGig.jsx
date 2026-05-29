import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/createGig.css";

function CreateGig() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);

  const [gigImage, setGigImage] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
    duration: "",
    skills: "",
    ExperienceLevel: "",
    whyChooseMe: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  
  const validateStep = () => {
    let newErrors = {};

    if (step === 1) {
      if (!form.title || form.title.length < 5)
        newErrors.title = "Title must be at least 5 characters";

      if (!form.category)
        newErrors.category = "Category is required";

      if (!form.price || form.price <= 0)
        newErrors.price = "Enter valid price";
    }

    if (step === 2) {
      if (!form.description || form.description.length < 20)
        newErrors.description = "Description must be at least 20 characters";

      if (!form.duration)
        newErrors.duration = "Duration is required";

      if (!form.skills)
        newErrors.skills = "Skills are required";

      if (!form.ExperienceLevel)
        newErrors.ExperienceLevel = "Experience level is required";
    }

    if (step === 3) {
      if (!form.whyChooseMe)
        newErrors.whyChooseMe = "This field is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep()) setStep(step + 1);
  };

  const prevStep = () => {
    setStep(step - 1);
  };



  const handleSubmit = async () => {
    if (!validateStep()) return;

    try {
      const token = localStorage.getItem("token");

      const formData = new FormData();

      Object.keys(form).forEach((key) => {
        formData.append(key, form[key]);
      });

      if (gigImage) {
        formData.append("gigImage", gigImage);
      }

      await axios.post(
        "http://localhost:5000/gig/create",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Gig created successfully ");
      navigate("/freelancer-dashboard");

    } catch (err) {
      console.log(err);
      alert("Error creating gig ");
    }
  };

  return (
    <div className="form-container">
      <div className="form-card">

        <h2>Create Gig (Step {step}/3)</h2>

        {/* ========== STEP 1 ========== */}
        {step === 1 && (
          <>
            <input
              name="title"
              placeholder="Title"
              onChange={handleChange}
            />
            <p className="error">{errors.title}</p>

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
              name="price"
              type="number"
              placeholder="Price"
              onChange={handleChange}
            />
            <p className="error">{errors.price}</p>
          </>
        )}

        {/* ========== STEP 2 ========== */}
        {step === 2 && (
          <>
            <textarea
              name="description"
              placeholder="Description"
              onChange={handleChange}
            />
            <p className="error">{errors.description}</p>

            <input
              name="duration"
              placeholder="Delivery Time"
              onChange={handleChange}
            />
            <p className="error">{errors.duration}</p>

            <input
              name="skills"
              placeholder="Skills"
              onChange={handleChange}
            />
            <p className="error">{errors.skills}</p>

            <input
              name="ExperienceLevel"
              placeholder="Experience Level"
              onChange={handleChange}
            />
            <p className="error">{errors.ExperienceLevel}</p>
          </>
        )}

        {/* ========== STEP 3 ========== */}
        {step === 3 && (
          <>
            <textarea
              name="whyChooseMe"
              placeholder="Why choose me"
              onChange={handleChange}
            />
            <p className="error">{errors.whyChooseMe}</p>

            <input
              type="file"
              onChange={(e) => setGigImage(e.target.files[0])}
            />

            <div className="preview">
              <h4>Preview</h4>
              <p><b>Title:</b> {form.title}</p>
              <p><b>Category:</b> {form.category}</p>
              <p><b>Price:</b> ₹{form.price}</p>
            </div>
          </>
        )}

        {/* ========== BUTTONS ========== */}
        <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>

          {step > 1 && (
            <button onClick={prevStep}>
              Back
            </button>
          )}

          {step < 3 && (
            <button onClick={nextStep}>
              Next
            </button>
          )}

          {step === 3 && (
            <button onClick={handleSubmit}>
              Create Gig
            </button>
          )}

        </div>

      </div>
    </div>
  );
}

export default CreateGig;