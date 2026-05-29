import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/wallet.css";

function Wallet() {
  const [wallet, setWallet] = useState(null);
  const [amount, setAmount] = useState("");
  const [addAmount, setAddAmount] = useState("");

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  useEffect(() => {
    const interval = setInterval(() => {
    fetchWallet();
  }, 3000); // refresh every 3 seconds

  return () => clearInterval(interval);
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

  // ================= ADD MONEY =================
  const handleAddMoney = async () => {
    if (!addAmount || Number(addAmount) <= 0) {
      return alert("Enter valid amount");
    }

    try {
      const { data } = await axios.post(
        "http://localhost:5000/wallet/add-money",
        { amount: Number(addAmount) },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (!window.Razorpay) {
        return alert("Razorpay not loaded");
      }

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY,
        amount: data.amount,
        currency: "INR",
        order_id: data.id,

        handler: async function (response) {
          await axios.post(
            "http://localhost:5000/wallet/verify-add-money",
            {
              paymentId: response.razorpay_payment_id,
              razorpayOrderId: response.razorpay_order_id,
              razorpaySignature: response.razorpay_signature,
              amount: Number(addAmount),
            },
            { headers: { Authorization: `Bearer ${token}` } }
          );

          alert("Money added!");
          setAddAmount("");
          fetchWallet();
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (err) {
      console.log(err);
      alert("Add money failed");
    }
  };

  // ================= WITHDRAW =================
  const handleWithdraw = async () => {
    if (!amount || Number(amount) <= 0) {
      return alert("Enter valid amount");
    }

    try {
      await axios.post(
        "http://localhost:5000/wallet/withdraw",
        { amount: Number(amount) },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Withdraw successful");
      setAmount("");
      fetchWallet();
    } catch (err) {
      alert(err.response?.data?.message || "Withdraw failed");
    }
  };

  if (!wallet) return <p style={{ padding: "20px" }}>Loading...</p>;

  return (
  <div className="walletPage">
    <h2 className="walletTitle">💰 Wallet</h2>

    {(role === "client" || role === "freelancer") && (
      <div className="balanceCard">
        <p>Available Balance</p>
        <h3>₹{wallet.balance}</h3>
      </div>
    )}

    {/* ===== CLIENT: ADD MONEY ===== */}
    {role === "client" && (
      <div className="card">
        <h3>Add Money</h3>

        <div className="inputGroup">
          <input
            type="number"
            placeholder="Enter amount"
            value={addAmount}
            onChange={(e) => setAddAmount(e.target.value)}
          />

          <button onClick={handleAddMoney}>
            Add Money
          </button>
        </div>

        <p className="infoText">💳 Add funds securely using Razorpay</p>
      </div>
    )}

    {/* ===== CLIENT TOTAL ===== */}
    {role === "client" && (
      <div className="card">
        <h3>Total Spent</h3>
        <p>
          ₹{
            wallet.transactions
              .filter((t) => t.type === "debit")
              .reduce((acc, t) => acc + t.amount, 0)
          }
        </p>
      </div>
    )}

    {/* ===== FREELANCER ===== */}
    {role === "freelancer" && (
      <div className="card">
        <p className="infoText">
          💼 Your earnings from completed work
        </p>
      </div>
    )}

    {/* ===== WITHDRAW ===== */}
    {role === "freelancer" && (
      <div className="card">
        <h3>Withdraw Money</h3>

        <div className="inputGroup">
          <input
            type="number"
            placeholder="Withdraw amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <button
            className="withdrawBtn"
            onClick={handleWithdraw}
          >
            Withdraw
          </button>
        </div>
      </div>
    )}

    {/* ===== TRANSACTIONS ===== */}
    <div className="card">
      <h3>Transactions</h3>

      <div className="transactions">
        {wallet.transactions.length === 0 && (
          <p>No transactions yet</p>
        )}

        {wallet.transactions
          .slice()
          .reverse()
          .map((t, i) => (
            <div key={i} className="transactionItem">
              <div className="transactionTop">
                <span
                  className={`amount ${
                    t.type === "credit" ? "credit" : "debit"
                  }`}
                >
                  {t.type === "credit" ? "➕" : "➖"} ₹{t.amount}
                </span>

                <span>{t.message}</span>
              </div>

              <span className="date">
                {new Date(t.date).toLocaleString()}
              </span>
            </div>
          ))}
      </div>
    </div>
  </div>
);
}

export default Wallet;