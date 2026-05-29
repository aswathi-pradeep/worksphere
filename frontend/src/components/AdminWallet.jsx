import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/adminWallet.css"

function AdminWallet() {
  const [wallet, setWallet] = useState(null);

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const navigate = useNavigate();

  // Protect route
  useEffect(() => {
    if (role !== "admin") {
      navigate("/");
    }
  }, [role, navigate]);

  useEffect(() => {
    fetchWallet();
  }, []);

  const fetchWallet = async () => {
    try {
      const res = await axios.get("http://localhost:5000/wallet", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setWallet(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  if (!wallet) return <p style={{ padding: "20px" }}>Loading...</p>;

 return (
  <div className="adminWallet">
    <div className="walletHeader">
      <h2>🏦 Admin Wallet</h2>
      <p>Platform earnings overview</p>
    </div>

    <div className="balanceCard">
      <h3>Total Commission</h3>
      <h1>₹{wallet.balance}</h1>
    </div>

    <div className="transactionsCard">
      <h3>Transactions</h3>

      {wallet.transactions.length === 0 && (
        <p className="empty">No transactions yet</p>
      )}

      {wallet.transactions
        .slice()
        .reverse()
        .map((t, i) => (
          <div key={i} className="transactionItem">
            <div className="transactionTop">
              <span className="amount">
                ➕ ₹{t.amount}
              </span>
              <span className="message">{t.message}</span>
            </div>

            <span className="date">
              {new Date(t.date).toLocaleString()}
            </span>
          </div>
        ))}
    </div>
  </div>
);
}

export default AdminWallet;