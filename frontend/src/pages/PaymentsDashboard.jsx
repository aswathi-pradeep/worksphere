import { useEffect, useState } from "react";
import axios from "axios";


function PaymentsDashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:5000/order/my", {
        headers: { Authorization: `Bearer ${token}` },
      });

      
      const paidOrders = res.data.filter(
        (o) => o.paymentStatus === "Paid"
      );

      setOrders(paidOrders);

    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };


  const totalEarnings = orders.reduce(
    (sum, o) => sum + (o.price || o.gig?.price || 0),
    0
  );

  const thisMonth = new Date().getMonth();
  const monthlyEarnings = orders
    .filter((o) => new Date(o.updatedAt).getMonth() === thisMonth)
    .reduce((sum, o) => sum + (o.price || o.gig?.price || 0), 0);

  const totalOrders = orders.length;

 
  const clientMap = {};

  orders.forEach((o) => {
    const name = o.client?.name || "Unknown";

    if (!clientMap[name]) {
      clientMap[name] = {
        total: 0,
        count: 0,
      };
    }

    clientMap[name].total += o.price || o.gig?.price || 0;
    clientMap[name].count += 1;
  });

  const topClients = Object.entries(clientMap).sort(
    (a, b) => b[1].total - a[1].total
  );

  if (loading) return <p>Loading payments...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Payments Dashboard</h2>

      {/* ================= SUMMARY ================= */}
      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <div className="card">
          <h3>Total Earnings</h3>
          <p>₹{totalEarnings}</p>
        </div>

        <div className="card">
          <h3>This Month</h3>
          <p>₹{monthlyEarnings}</p>
        </div>

        <div className="card">
          <h3>Paid Orders</h3>
          <p>{totalOrders}</p>
        </div>
      </div>

      {/* ================= TOP CLIENTS ================= */}
      <h3 style={{ marginTop: "30px" }}>👥 Top Clients</h3>

      {topClients.length === 0 ? (
        <p>No clients yet</p>
      ) : (
        topClients.map(([name, data], i) => (
          <div key={i} className="card">
            <p><b>{name}</b></p>
            <p>Total Paid: ₹{data.total}</p>
            <p>Orders: {data.count}</p>
          </div>
        ))
      )}

      {/* ================= PAYMENT HISTORY ================= */}
      <h3 style={{ marginTop: "30px" }}>Payment History</h3>

      {orders.length === 0 ? (
        <p>No payments yet</p>
      ) : (
        orders.map((o) => (
          <div key={o._id} className="card">
            <p><b>{o.gig?.title || o.job?.title}</b></p>

            <p>Client: {o.client?.name}</p>
            <p>Amount: ₹{o.price || o.gig?.price}</p>

            <p>
              Date: {new Date(o.updatedAt).toLocaleString()}
            </p>

            <p style={{ color: "green" }}>Paid </p>
          </div>
        ))
      )}
    </div>
  );
}

export default PaymentsDashboard;











// import { useEffect, useState } from "react";
// import axios from "axios";

// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   Tooltip,
//   CartesianGrid,
//   ResponsiveContainer,
//   PieChart,
//   Pie,
//   Cell,
// } from "recharts";

// function PaymentsDashboard() {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const token = localStorage.getItem("token");

//   useEffect(() => {
//     fetchOrders();
//   }, []);

//   const fetchOrders = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/order/my", {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       const paidOrders = res.data.filter(
//         (o) => o.paymentStatus === "Paid"
//       );

//       setOrders(paidOrders);
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ================= SUMMARY =================
//   const totalEarnings = orders.reduce(
//     (sum, o) => sum + (o.price || o.gig?.price || 0),
//     0
//   );

//   const totalOrders = orders.length;

//   // ================= MONTHLY DATA =================
//   const monthlyData = {};

//   orders.forEach((o) => {
//     const date = new Date(o.updatedAt);
//     const month = date.toLocaleString("default", { month: "short" });

//     if (!monthlyData[month]) {
//       monthlyData[month] = 0;
//     }

//     monthlyData[month] += o.price || o.gig?.price || 0;
//   });

//   const chartData = Object.keys(monthlyData).map((m) => ({
//     month: m,
//     earnings: monthlyData[m],
//   }));

//   // ================= CLIENT PIE =================
//   const clientMap = {};

//   orders.forEach((o) => {
//     const name = o.client?.name || "Unknown";

//     if (!clientMap[name]) {
//       clientMap[name] = 0;
//     }

//     clientMap[name] += o.price || o.gig?.price || 0;
//   });

//   const pieData = Object.keys(clientMap).map((name) => ({
//     name,
//     value: clientMap[name],
//   }));

//   const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

//   if (loading) return <p>Loading...</p>;

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>💰 Payments Dashboard</h2>

//       {/* SUMMARY */}
//       <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
//         <div className="card">
//           <h3>Total Earnings</h3>
//           <p>₹{totalEarnings}</p>
//         </div>

//         <div className="card">
//           <h3>Paid Orders</h3>
//           <p>{totalOrders}</p>
//         </div>
//       </div>

//       {/* 📈 LINE CHART */}
//       <h3 style={{ marginTop: "40px" }}>📈 Monthly Earnings</h3>

//       <div style={{ width: "100%", height: 300 }}>
//         <ResponsiveContainer>
//           <LineChart data={chartData}>
//             <CartesianGrid strokeDasharray="3 3" />
//             <XAxis dataKey="month" />
//             <YAxis />
//             <Tooltip />
//             <Line type="monotone" dataKey="earnings" stroke="#8884d8" />
//           </LineChart>
//         </ResponsiveContainer>
//       </div>

//       {/* 🥧 PIE CHART */}
//       <h3 style={{ marginTop: "40px" }}>👥 Earnings by Client</h3>

//       <div style={{ width: "100%", height: 300 }}>
//         <ResponsiveContainer>
//           <PieChart>
//             <Pie
//               data={pieData}
//               dataKey="value"
//               nameKey="name"
//               outerRadius={100}
//               label
//             >
//               {pieData.map((entry, index) => (
//                 <Cell
//                   key={index}
//                   fill={COLORS[index % COLORS.length]}
//                 />
//               ))}
//             </Pie>
//             <Tooltip />
//           </PieChart>
//         </ResponsiveContainer>
//       </div>

//       {/* PAYMENT HISTORY */}
//       <h3 style={{ marginTop: "40px" }}>📄 Payment History</h3>

//       {orders.map((o) => (
//         <div key={o._id} className="card">
//           <p><b>{o.gig?.title || o.job?.title}</b></p>
//           <p>Client: {o.client?.name}</p>
//           <p>₹{o.price || o.gig?.price}</p>
//           <p>{new Date(o.updatedAt).toLocaleString()}</p>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default PaymentsDashboard;