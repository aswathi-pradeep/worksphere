import { useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import VerifyOtp from "../pages/VerifyOtp";
import "../styles/AuthModal.css";

function AuthModal() {
  const { showLogin, showSignup,showOtp, setShowLogin, setShowSignup,setShowOtp } =
    useContext(AuthContext);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      setShowLogin(false);
      setShowSignup(false);
      setShowOtp(false)
    }
  }, [showLogin, showSignup,showOtp]);

  if (!showLogin && !showSignup && !showOtp) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-box">

        <button
          className="close-btn"
          onClick={() => {
  setShowLogin(false);
  setShowSignup(false);
  setShowOtp(false);
}}
        >
          ✖
        </button>

        {showLogin && <Login />}
        {showSignup && <Signup />}
        {showOtp && <VerifyOtp />}

      </div>
    </div>
  );
}

export default AuthModal;