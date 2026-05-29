import { useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "../styles/verify.css";
import Swal from "sweetalert2";

function VerifyOtp() {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { setShowOtp, setShowLogin } = useContext(AuthContext);

  const email = localStorage.getItem("email");

  // ================= VERIFY OTP =================
  const handleVerify = async (e) => {
    e.preventDefault();

    if (!otp) return alert("Enter OTP");

    try {
      setLoading(true);

      await axios.post("http://localhost:5000/auth/verifyOtp", {
        email,
        otp,
      });

    Swal.fire({
  title: "Email Verified ",
  text: "Your account is now active!",
  icon: "success",
  confirmButtonColor: "#4f46e5",
}).then(() => {
  setShowOtp(false);
  setShowLogin(false);
});

    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Invalid OTP ❌");
    } finally {
      setLoading(false);
    }
  };

  // ================= RESEND OTP =================
  const handleResendOtp = async () => {
    try {
      await axios.post("http://localhost:5000/auth/resend-otp", {
        email,
      });

      Swal.fire("OTP Sent 🔁", "Check your email again", "success");

    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Failed to resend OTP");
    }
  };

  return (
    <div className="otp-box">
      <h2>Verify OTP</h2>

      <form onSubmit={handleVerify}>
        <input
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Verifying..." : "Verify OTP"}
        </button>

        {/* IMPORTANT FIX */}
       <p className="resend-text" onClick={handleResendOtp}>
  Resend OTP
</p>
      </form>
    </div>
  );
}

export default VerifyOtp;