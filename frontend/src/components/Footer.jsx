import { useNavigate } from "react-router-dom";
import "../styles/footer.css";

export default function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="footer">

      <div className="footer-container">

        {/* LEFT */}
        <div className="footer-left">
          <h2>WorkSphere</h2>
          <p>
            A modern freelance marketplace where clients and freelancers connect,
            collaborate, and grow together.
          </p>
        </div>

        {/* LINKS */}
        <div className="footer-links">

          <h4>Quick Links</h4>

          <p onClick={() => navigate("/")}>Home</p>
          <p onClick={() => navigate("/gigs")}>Browse Gigs</p>
          <p onClick={() => navigate("/create-job")}>Post Job</p>
          <p onClick={() => navigate("/wishlist")}>Wishlist</p>

        </div>

        {/* FOR FREELANCERS */}
        <div className="footer-links">

          <h4>Freelancers</h4>

          <p onClick={() => navigate("/freelancer-dashboard")}>Dashboard</p>
          <p onClick={() => navigate("/create-gig")}>Create Gig</p>
          <p onClick={() => navigate("/orders")}>My Orders</p>

        </div>

        {/* SUPPORT */}
        <div className="footer-links">

          <h4>Support</h4>

          <p>Help Center</p>
          <p>Privacy Policy</p>
          <p>Terms of Service</p>

        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} WorkSphere. All rights reserved.
      </div>

    </footer>
  );
}