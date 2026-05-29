import { useState } from "react";
import axios from "axios";
import "../styles/contact.css";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setErrors((prev) => ({
      ...prev,
      [e.target.name]: "",
    }));

    setSuccess("");
  };

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Invalid email";
    }

    if (!form.subject.trim()) newErrors.subject = "Subject is required";

    if (!form.message.trim()) {
      newErrors.message = "Message is required";
    } else if (form.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      await axios.post("http://localhost:5000/contact", form);

      setSuccess("Your message has been sent successfully.");

      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

      setErrors({});
    } catch (err) {
      setSuccess("");
      alert(err.response?.data?.message || "Failed to send message");
    }
  };

  return (
    <div className="contactPage">
      <div className="contactContainer">
        <div className="contactHeader">
          <h1>Contact WorkSphere</h1>
          <p>Have a question, feedback, or need support? Send us a message.</p>
        </div>

        <div className="contactGrid">
          <div className="contactInfo">
            <h2>Get in Touch</h2>

            <div className="infoItem">
              <span>📧</span>
              <div>
                <h4>Email</h4>
                <p>support@worksphere.com</p>
              </div>
            </div>

            <div className="infoItem">
              <span>📞</span>
              <div>
                <h4>Phone</h4>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="infoItem">
              <span>📍</span>
              <div>
                <h4>Location</h4>
                <p>Kerala, India</p>
              </div>
            </div>
          </div>

          <div className="contactFormCard">
            <h2>Send Message</h2>

            {success && <div className="successBox">{success}</div>}

            <form onSubmit={handleSubmit} className="contactForm">
              <div>
                <input
                  name="name"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={handleChange}
                />
                {errors.name && <p className="errorText">{errors.name}</p>}
              </div>

              <div>
                <input
                  name="email"
                  placeholder="Your Email"
                  value={form.email}
                  onChange={handleChange}
                />
                {errors.email && <p className="errorText">{errors.email}</p>}
              </div>

              <div>
                <input
                  name="subject"
                  placeholder="Subject"
                  value={form.subject}
                  onChange={handleChange}
                />
                {errors.subject && <p className="errorText">{errors.subject}</p>}
              </div>

              <div>
                <textarea
                  name="message"
                  placeholder="Write your message..."
                  rows="6"
                  value={form.message}
                  onChange={handleChange}
                />
                {errors.message && <p className="errorText">{errors.message}</p>}
              </div>

              <button type="submit" className="contactBtn">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;