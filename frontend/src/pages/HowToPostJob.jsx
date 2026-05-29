import { useState } from "react";
import "../styles/jobGuide.css";
import { useNavigate } from "react-router-dom";

function HowToPostJob() {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(1);

  const steps = [
    {
      title: "Create Account",
      desc: "Start by signing up as a client on the platform. Fill in your basic details such as name, email, and password. Make sure your profile information is accurate because freelancers will use it to understand your business identity. A complete profile increases trust and improves freelancer responses.",
    },
    {
      title: "Go to Post Job Page",
      desc: "After logging in, navigate to the dashboard and click on 'Post Job'. This page is where you will create and publish your job listing. It is designed to guide you step-by-step so you don’t miss any important details.",
    },
    {
      title: "Write a Clear Job Title",
      desc: "Your job title is the first thing freelancers will see. Make it clear, specific, and professional. For example, instead of writing 'Need website', write 'Need a React Developer for E-commerce Website'. A good title attracts better and more qualified freelancers.",
    },
    {
      title: "Add Detailed Job Description",
      desc: "Explain your project in detail. Include features, goals, requirements, and expected outcome. The more clarity you provide, the better proposals you will receive. Avoid vague descriptions because they reduce the quality of applications.",
    },
    {
      title: "Set Budget and Timeline",
      desc: "Choose a realistic budget based on your project complexity. Also define a clear timeline for completion. Freelancers prefer well-defined budgets and deadlines because it helps them plan their work efficiently.",
    },
    {
      title: "Publish Your Job",
      desc: "Once all details are filled correctly, click publish. Your job will become visible to freelancers on the platform. You will start receiving proposals which you can review, compare, and accept based on your requirements.",
    },
  ];

  return (
    <div className="guide-page">

      {/* HERO */}
      <div className="guide-hero">
        <h1>How to Post a Job</h1>

        <button onClick={() => navigate("/create-job")}>
          Post a Job Now
        </button>
      </div>

      {/* PROGRESS DOTS */}
      <div className="progress-bar">
        {steps.map((_, i) => (
          <div
            key={i}
            className={`dot ${activeStep === i + 1 ? "active" : ""}`}
          />
        ))}
      </div>

      {/* STEPS SECTION */}
      <div className="guide-section">

        <h2>Step-by-Step Guide</h2>

        {steps.map((step, i) => (
          <div
            key={i}
            className={`step-card ${activeStep === i + 1 ? "active-card" : ""}`}
            onClick={() => setActiveStep(i + 1)}
            style={{ cursor: "pointer" }}
          >

            <h3>
              {i + 1}. {step.title}
            </h3>

            {activeStep === i + 1 && (
              <p>{step.desc}</p>
            )}

          </div>
        ))}

      </div>

      {/* COMMON MISTAKES */}
      <div className="mistakes">

        <h2>⚠ Common Mistakes to Avoid</h2>

        <div className="mistake-grid">

          <div className="mistake-card">❌ Vague job titles</div>
          <div className="mistake-card">❌ No clear budget</div>
          <div className="mistake-card">❌ Missing details</div>
          <div className="mistake-card">❌ Unrealistic deadlines</div>

        </div>

      </div>

      {/* CTA */}
      <div className="cta">

        <h2>Ready to hire top freelancers?</h2>

        <button onClick={() => navigate("/create-job")}>
          Start Now
        </button>

      </div>

    </div>
  );
}

export default HowToPostJob;