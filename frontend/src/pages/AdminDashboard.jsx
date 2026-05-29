import { useEffect, useState } from "react";
import axios from "axios";
import AdminLayout from "../components/AdminLayout";
import { useNavigate } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  //  Protect admin route
  useEffect(() => {
    if (role !== "admin") {
      navigate("/");
    }
  }, [role, navigate]);

  //  Fetch stats
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get("http://localhost:5000/admin/stats", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setStats(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    if (role === "admin") {
      fetchStats();
    }
  }, [role, token]);

  if (!stats) return <p>Loading...</p>;

  const data = [
    { name: "Users", value: stats.users },
    { name: "Clients", value: stats.clients },
    { name: "Freelancers", value: stats.freelancers },
    { name: "Orders", value: stats.orders },
  ];

  return (
    <AdminLayout>
      <div style={{ padding: "20px" }}>
        <h1 style={{ marginBottom: "20px" }}>Admin Dashboard 🚀</h1>

        <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
          <Card title="Total Users" value={stats.users} desc="All registered users" />
          <Card title="Clients" value={stats.clients} desc="Posting jobs" />
          <Card title="Freelancers" value={stats.freelancers} desc="Doing work" />
          <Card title="Orders" value={stats.orders} desc="Total transactions" />
          <Card title="Revenue" value={`₹${stats.revenue}`} desc="Your earnings" />
        </div>

        
        
        <div
          style={{
            marginTop: "40px",
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h3 style={{ marginBottom: "20px" }}>Platform Overview</h3>

          <div style={{ width: "100%", height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}


function Card({ title, value, desc }) {
  return (
    <div
      style={{
        flex: "1",
        minWidth: "200px",
        background: "#fff",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
      }}
    >
      <h4>{title}</h4>
      <h2 style={{ margin: "10px 0" }}>{value}</h2>
      <p style={{ color: "gray", fontSize: "14px" }}>{desc}</p>
    </div>
  );
}