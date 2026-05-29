import { useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import Swal from "sweetalert2";
import "../styles/login.css";

function Login() {
  const navigate = useNavigate();
  const { setShowLogin, setUser } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  const [showForgot, setShowForgot] = useState(false);
  const [showOtp, setShowOtp] = useState(false);
  const [showReset, setShowReset] = useState(false);
  const [showVerify, setShowVerify] = useState(false);

  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post("http://localhost:5000/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      const payload = JSON.parse(atob(res.data.token.split(".")[1]));
      localStorage.setItem("userId", payload.userId);

      setUser({
        token: res.data.token,
        role: res.data.role,
        userId: payload.userId,
      });

      setShowLogin(false);
      Swal.fire("Login Successful 🚀", "", "success");

      if (res.data.role === "admin") navigate("/admin");
      else if (res.data.role === "client") navigate("/client-dashboard");
      else navigate("/freelancer-dashboard");

    } catch (err) {
      const res = err.response?.data;

      // 🔴 NOT VERIFIED CASE
      if (res?.needVerification) {
        localStorage.setItem("email", res.email);

        setError("Account not verified");

        setShowVerify(true);
        setShowForgot(false);
        setShowOtp(false);
        setShowReset(false);

        return;
      }

      setError(res?.message || "Login failed");
    }
  };

  const sendOtp = async () => {
    try {
      await axios.post("http://localhost:5000/auth/forgot-password", {
        email,
      });

      setShowForgot(false);
      setShowOtp(true);
      setError("");

    } catch (err) {
      setError(err.response?.data?.message);
    }
  };

  const verifyOtp = async () => {
    try {
      await axios.post("http://localhost:5000/auth/verify-reset-otp", {
        email,
        otp,
      });

      setShowOtp(false);
      setShowReset(true);
      setError("");

    } catch (err) {
      setError(err.response?.data?.message);
    }
  };

  const resetPassword = async () => {
    try {
      if (newPassword !== confirmPassword) {
        setError("Passwords do not match");
        return;
      }

      await axios.post("http://localhost:5000/auth/reset-password", {
        email,
        otp,
        newPassword,
      });

      Swal.fire("Password Reset Successful 🎉");

      setShowReset(false);

    } catch (err) {
      setError(err.response?.data?.message);
    }
  };

  const resendVerifyOtp = async () => {
    try {
      await axios.post("http://localhost:5000/auth/resend-otp", {
        email: localStorage.getItem("email"),
      });

      Swal.fire("OTP Sent 🔁", "Check your email", "success");

    } catch (err) {
      Swal.fire("Error", err.response?.data?.message, "error");
    }
  };

  const isModalOpen = showForgot || showOtp || showReset || showVerify;

  return (
    <div className="auth-container">

      {/* LOGIN */}
      {!isModalOpen && (
        <form className="auth-card" onSubmit={handleLogin}>
          <h2>Login</h2>

          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p className="error">{error}</p>}

          <button type="submit">Login</button>

          <p className="link" onClick={() => setShowForgot(true)}>
            Forgot Password?
          </p>
        </form>
      )}

      {/* FORGOT */}
      {showForgot && (
        <div className="modal">
          <div className="modal-box">
            <h3>Forgot Password</h3>
            <input value={email} onChange={(e) => setEmail(e.target.value)} />
            <button onClick={sendOtp}>Send OTP</button>
          </div>
        </div>
      )}

      {/* RESET OTP */}
      {showOtp && (
        <div className="modal">
          <div className="modal-box">
            <h3>Verify OTP</h3>

            <input onChange={(e) => setOtp(e.target.value)} />

            <button onClick={verifyOtp}>Verify</button>
          </div>
        </div>
      )}

      {/* RESET PASSWORD */}
      {showReset && (
        <div className="modal">
          <div className="modal-box">
            <h3>Reset Password</h3>

            <input
              type="password"
              placeholder="New Password"
              onChange={(e) => setNewPassword(e.target.value)}
            />

            <input
              type="password"
              placeholder="Confirm Password"
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            <button onClick={resetPassword}>Reset</button>
          </div>
        </div>
      )}

      {/* VERIFY ACCOUNT MODAL */}
      {showVerify && (
        <div className="modal">
          <div className="modal-box">
            <h3>Account Not Verified</h3>

            <p>Please verify your email</p>

            <button onClick={resendVerifyOtp}>
              Resend OTP
            </button>

            <button
              onClick={() => {
                setShowVerify(false);
                setShowOtp(true);
              }}
            >
              Enter OTP
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default Login;