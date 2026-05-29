import { useState, useContext, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { AuthContext } from "../context/AuthContext";
import "../styles/signup.css";

function Signup() {
  const navigate = useNavigate();
  const { setShowLogin, setShowSignup, setShowOtp, signupRole } =
    useContext(AuthContext);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: signupRole,
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm((prev) => ({ ...prev, role: signupRole }));
  }, [signupRole]);

  const handleChange = (e) => {
  const { name, value } = e.target;

  let updatedValue = value;

  if (name === "phone") {
    updatedValue = value.replace(/\D/g, "").slice(0, 10);
  }

  setForm({ ...form, [name]: updatedValue });

  setErrors((prev) => ({ ...prev, [name]: "" }));
};

  const validate = () => {
  const newErrors = {};

  const name = form.name.trim();
  const email = form.email.trim().toLowerCase();
  const phone = form.phone.trim();
  const password = form.password;
  const confirmPassword = form.confirmPassword;

  // NAME
  if (!name) {
    newErrors.name = "Full name is required";
  } else if (name.length < 3) {
    newErrors.name = "Name must be at least 3 characters";
  } else if (name.length > 40) {
    newErrors.name = "Name cannot exceed 40 characters";
  } else if (!/^[A-Za-z ]+$/.test(name)) {
    newErrors.name = "Name can contain only letters and spaces";
  } else if (/\s{2,}/.test(name)) {
    newErrors.name = "Name cannot contain multiple spaces";
  }

  // EMAIL
  if (!email) {
    newErrors.email = "Email is required";
  } else if (email.length > 60) {
    newErrors.email = "Email is too long";
  } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/.test(email)) {
    newErrors.email = "Enter a valid email address";
  }

  // PHONE
  if (!phone) {
    newErrors.phone = "Phone number is required";
  } else if (!/^[6-9]\d{9}$/.test(phone)) {
    newErrors.phone = "Enter a valid 10-digit mobile number";
  }

  // PASSWORD
  if (!password) {
    newErrors.password = "Password is required";
  } else if (password.length < 8) {
    newErrors.password = "Password must be at least 8 characters";
  } else if (password.length > 20) {
    newErrors.password = "Password cannot exceed 20 characters";
  } else if (!/[A-Z]/.test(password)) {
    newErrors.password = "Include at least one uppercase letter";
  } else if (!/[a-z]/.test(password)) {
    newErrors.password = "Include at least one lowercase letter";
  } else if (!/[0-9]/.test(password)) {
    newErrors.password = "Include at least one number";
  } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    newErrors.password = "Include at least one special character";
  } else if (/\s/.test(password)) {
    newErrors.password = "Password cannot contain spaces";
  }

  // CONFIRM PASSWORD
  if (!confirmPassword) {
    newErrors.confirmPassword = "Confirm password is required";
  } else if (password !== confirmPassword) {
    newErrors.confirmPassword = "Passwords do not match";
  }

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};

const handleSignup = async (e) => {
  e.preventDefault();

  if (!validate()) return;

  try {
    Swal.fire({
      title: "Creating account...",
      text: "Please wait",
      allowOutsideClick: false,
      allowEscapeKey: false,
      showConfirmButton: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });

    await axios.post("http://localhost:5000/auth/signup", form);

    Swal.close();

    await Swal.fire({
      title: "Success 🎉",
      text: "Check OTP to verify",
      icon: "success",
    });

    localStorage.setItem("email", form.email);

    setShowLogin(false);
    setShowSignup(false);
    setShowOtp(true);

  } catch (error) {
    Swal.close();

    Swal.fire(
      "Signup Failed ❌",
      error.response?.data?.message || "Something went wrong",
      "error"
    );
  }
};

  return (
    <div className="signup-card">
      <h2>Signup ({form.role})</h2>

      <form onSubmit={handleSignup} className="signup-form">

        {/* NAME */}
<input
  name="name"
  placeholder="Full Name"
  value={form.name}
  onChange={handleChange}
/>        {errors.name && <p className="error">{errors.name}</p>}

        {/* EMAIL */}
<input
  name="email"
  placeholder="Email"
  value={form.email}
  onChange={handleChange}
/>        {errors.email && <p className="error">{errors.email}</p>}

        {/* PHONE */}
<input
  name="phone"
  placeholder="Phone Number"
  value={form.phone}
  onChange={handleChange}
  maxLength={10}
/>        {errors.phone && <p className="error">{errors.phone}</p>}

        {/* PASSWORD */}
        <input type="password" name="password" placeholder="Password" onChange={handleChange} />
        {errors.password && <p className="error">{errors.password}</p>}

        {/* CONFIRM PASSWORD */}
        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          onChange={handleChange}
        />
        {errors.confirmPassword && (
          <p className="error">{errors.confirmPassword}</p>
        )}

        <button type="submit" className="signup-btn">
          Create Account
        </button>

        <p className="link-text">
          Already have an account?{" "}
<span
  onClick={() => {
    setShowSignup(false);
    setShowLogin(true);
  }}
>
  Login
</span>        </p>
      </form>
    </div>
  );
}

export default Signup;