import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "../styles/home.css";

function Home() {
  const { setShowLogin, setShowSignup, setSignupRole} = useContext(AuthContext);
  const navigate = useNavigate();

  const [role, setRole] = useState("");

  const [gigs, setGigs] = useState([]);

  const [search, setSearch] = useState("");

  const userId = localStorage.getItem("userId"); 
  useEffect(() => {
    fetchGigs();
  }, []);

  const fetchGigs = async () => {
    try {
      const res = await axios.get("http://localhost:5000/gig/all");
      setGigs(res.data.slice(0, 4));
    } catch (err) {
      console.log(err);
    }
  };

 
 const handleViewGig = (gigId) => {
  const token = localStorage.getItem("token");

  if (token) {
    navigate(`/gig/${gigId}`);
    return;
  }

  Swal.fire({
    title: "Login Required",
    html: `
      <input id="swal-email" class="swal2-input" placeholder="Email">
      <input id="swal-password" type="password" class="swal2-input" placeholder="Password">
    `,
    showCancelButton: true,
    confirmButtonText: "Login",
    focusConfirm: false,

    preConfirm: async () => {
      const email = document.getElementById("swal-email").value;
      const password = document.getElementById("swal-password").value;

      if (!email || !password) {
        Swal.showValidationMessage("Email & Password required");
        return false;
      }

      try {
        const res = await axios.post("http://localhost:5000/auth/login", {
          email,
          password,
        });

        localStorage.setItem("token", res.data.token);
        localStorage.setItem("role", res.data.role);

        const payload = JSON.parse(atob(res.data.token.split(".")[1]));
        localStorage.setItem("userId", payload.userId);

        return true; // ✅ IMPORTANT FIX
      } catch (err) {
        Swal.showValidationMessage(
          err.response?.data?.message || "Login failed"
        );
        return false;
      }
    },
  }).then((result) => {
    if (result.isConfirmed) {
      navigate(`/gig/${gigId}`);
    }
  });
};

  return (
    <div className="home">

      <div className="container">

      {/* HERO */}
      <div className="hero">
        <h1>
          Find the perfect <span>freelance</span> services
        </h1>

        <div className="search-box">
           <input
              placeholder="Search for any service..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
           />
         <button onClick={() => navigate(`/gigs?search=${search}`)}>
            Search
           </button>    
        </div>

        {/* 🔥 ROLE SIGNUP SECTION (ONLY IF NOT LOGGED IN) */}
        {!userId && (
          <div className="role-signup">
            <h3>Join WorkSphere as</h3>

            <div className="role-buttons">
              <button onClick={() => {
  setSignupRole("client");
  setShowSignup(true);
}}>
  Client
</button>

<button onClick={() => {
  setSignupRole("freelancer");
  setShowSignup(true);
}}>
  Freelancer
</button>
            </div>
          </div>
        )}

        <button className="cta-btn" onClick={() => setShowLogin(true)}>
          Get Started
        </button>
      </div>
     


     <div className="section role-benefits">
  <h2>Choose Your Path</h2>

  <div className="role-grid">

    <div className="role-card">
      <h3>👨‍💼 For Clients</h3>
      <ul>
        <li>✔ Post jobs easily</li>
        <li>✔ Hire top freelancers</li>
        <li>✔ Secure payments</li>
      </ul>
    </div>

    <div className="role-card">
      <h3>🧑‍💻 For Freelancers</h3>
      <ul>
        <li>✔ Find real clients</li>
        <li>✔ Earn money online</li>
        <li>✔ Build your portfolio</li>
      </ul>
    </div>

  </div>
</div>

      

      <div className="section how-section">
  <h2>How WorkSphere Works ⚙️</h2>

  <div className="how-grid">
    <div className="how-card">
      <h3>1️⃣ Create Account</h3>
      <p>Sign up as a client or freelancer.</p>
    </div>

    <div className="how-card">
      <h3>2️⃣ Post or Apply</h3>
      <p>Clients post jobs, freelancers send proposals.</p>
    </div>

    <div className="how-card">
      <h3>3️⃣ Get Work Done</h3>
      <p>Collaborate and track progress easily.</p>
    </div>

    <div className="how-card">
      <h3>4️⃣ Secure Payment</h3>
      <p>Release payment after work completion.</p>
    </div>
  </div>
</div>



      {/* POPULAR SERVICES */}
      <div className="section">
        <h2>Popular Services</h2>

        <div className="categories">
          <div className="cat-card">💻 Web Dev</div>
          <div className="cat-card">🎨 Design</div>
          <div className="cat-card">📱 App Dev</div>
          <div className="cat-card">✍️ Writing</div>
        </div>
      </div>

      {/* GIGS */}
      <div className="section">
        <h2>Featured Gigs</h2>

        <div className="gigs">
          {gigs.map((gig) => (
            <div className="gig-card" key={gig._id}>
              <img src="/default.png" alt="gig" />

              <h3>{gig.title}</h3>
              <p>{gig.description.substring(0, 60)}...</p>

              <div className="gig-footer">
                <span>₹{gig.price}</span>

                {/* 🔥 FIXED BUTTON */}
                <button onClick={() => handleViewGig(gig._id)}>
                   View
               </button>
              </div>
            </div>
          ))}
        </div>
      </div>



<div className="stats-section">
  <div className="stat-box">
    <h2>10K+</h2>
    <p>Freelancers</p>
  </div>

  <div className="stat-box">
    <h2>5K+</h2>
    <p>Jobs Posted</p>
  </div>

  <div className="stat-box">
    <h2>2K+</h2>
    <p>Completed Orders</p>
  </div>

  <div className="stat-box">
    <h2>₹50L+</h2>
    <p>Paid to Freelancers</p>
  </div>
</div>


      <div className="section">
  <h2>What Our Users Say 💬</h2>

  <div className="testimonial-grid">
    <div className="testimonial-card">
      <p>"Great platform! I found my first client in 2 days."</p>
      <h4>- Rahul, Freelancer</h4>
    </div>

    <div className="testimonial-card">
      <p>"Easy hiring and smooth payments. Highly recommend."</p>
      <h4>- Anjali, Client</h4>
    </div>

    <div className="testimonial-card">
      <p>"Very clean UI and fast support."</p>
      <h4>- Arjun, Developer</h4>
    </div>
  </div>
</div>



<div className="section faq">
  <h2>Frequently Asked Questions ❓</h2>

  <div className="faq-item">
    <h4>How do I get started?</h4>
    <p>Sign up and choose your role.</p>
  </div>

  <div className="faq-item">
    <h4>Is payment secure?</h4>
    <p>Yes, we use secure payment systems.</p>
  </div>

  <div className="faq-item">
    <h4>How do freelancers get paid?</h4>
    <p>After order completion via wallet system.</p>
  </div>
</div>





      <div className="why-choose-section">
        
        <h2>Why Freelancers Love Us</h2>

        <div className="why-grid">

          <div className="why-card">⚡ More Job Opportunities</div>
          <div className="why-card">💰 Secure Payments</div>
          <div className="why-card">📈 Grow Your Income</div>
          <div className="why-card">⭐ Build Reputation</div>

        </div>

      </div>

      </div>

    </div>
  );
}

export default Home;