import { useState } from "react";
import axios from "axios";

function ReportForm({ order, role, token, onClose }) {
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!reason) return alert("Please select a reason");

    if (reason === "Other" && !message.trim()) {
      return alert("Please explain your issue");
    }

    try {
      setLoading(true);

      await axios.post(
        "http://localhost:5000/report",
        {
          reportedUser:
            role === "client"
              ? order.freelancer._id
              : order.client._id,
          orderId: order._id,
          reason,
          message,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert("Report submitted successfully");
      onClose();

    } catch (err) {
      console.log(err);
      alert("Failed to submit report");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h2>Report User</h2>

        {/* REASON DROPDOWN */}
        <label>Reason</label>
        <select
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          style={styles.input}
        >
          <option value="">Select a reason</option>
          <option>Spam</option>
          <option>Fraud / Scam</option>
          <option>Payment Issue</option>
          <option>Abusive Behavior</option>
          <option>Poor Quality Work</option>
          <option>Late Delivery</option>
          <option>Not Responding</option>
          <option>Other</option>
        </select>

        {/* MESSAGE */}
        <label>Explain (optional)</label>
        <textarea
          placeholder="Describe your issue..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={styles.textarea}
        />

        {/* BUTTONS */}
        <div style={styles.actions}>
          <button onClick={onClose} style={styles.cancel}>
            Cancel
          </button>

          <button onClick={handleSubmit} style={styles.submit}>
            {loading ? "Submitting..." : "Submit Report"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ReportForm;



const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    width: "400px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  input: {
    padding: "8px",
  },
  textarea: {
    padding: "8px",
    minHeight: "80px",
  },
  actions: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px",
  },
  cancel: {
    background: "#ccc",
    padding: "8px 15px",
    border: "none",
  },
  submit: {
    background: "#e74c3c",
    color: "#fff",
    padding: "8px 15px",
    border: "none",
  },
};