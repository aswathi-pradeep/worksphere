import { useNavigate } from "react-router-dom";
import "../styles/infoPages.css";

function About() {
  const navigate = useNavigate();

  return (
    <div className="infoPage">
      <div className="infoHero">
        <h1>About WorkSphere</h1>
        <p>
          Connecting clients and freelancers in one powerful marketplace.
        </p>
      </div>

      <div className="infoCard">
        <h2>Who We Are</h2>
        <p>
          WorkSphere is a freelancer marketplace platform where clients can post
          jobs or purchase gigs, and freelancers can apply, deliver work, and
          receive payments securely.
        </p>
      </div>

      <div className="infoGrid">
        <div className="infoCard">
          <h3>For Clients</h3>
          <p>
            Post jobs, browse gigs, review proposals, manage orders, and pay
            securely after work completion.
          </p>
        </div>

        <div className="infoCard">
          <h3>For Freelancers</h3>
          <p>
            Create gigs, apply for jobs, deliver projects, request revisions,
            and track earnings.
          </p>
        </div>

        <div className="infoCard">
          <h3>Safe Workflow</h3>
          <p>
            From project creation to delivery, payment, wallet, and reports —
            everything stays organized in one system.
          </p>
        </div>
      </div>

      <div className="infoCard center">
        <h2>Our Goal</h2>
        <p>
          To make freelance collaboration simple, transparent, and efficient for
          both clients and freelancers.
        </p>

        <button
          className="primaryBtn"
          onClick={() => navigate("/contact")}
        >
          Contact Us
        </button>
      </div>
    </div>
  );
}

export default About;