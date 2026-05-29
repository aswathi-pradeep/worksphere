// import { useEffect, useState } from "react";
// import axios from "axios";
// import { useParams, useNavigate } from "react-router-dom";
// import "../styles/orderDetails.css";
// import ReportForm from "../components/ReportForm"; // adjust path
// import Chat from "../components/Chat";

// function OrderDetails() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [order, setOrder] = useState(null);
//   const [deliveryMsg, setDeliveryMsg] = useState("");
//   const [file, setFile] = useState(null);

//   const [showReport, setShowReport] = useState(false);

//   const token = localStorage.getItem("token");
//   const role = localStorage.getItem("role");


//   let user = null;
//   try {
//     const userData = localStorage.getItem("currentUser");
//     user =
//       userData && userData !== "undefined"
//         ? JSON.parse(userData)
//         : null;
//   } catch {
//     user = null;
//   }

//   const userId = user?._id || localStorage.getItem("userId");


//   // ================= FETCH ORDER =================
//   const fetchOrder = async () => {
//     try {
//       const res = await axios.get(
//         `http://localhost:5000/order/${id}`,
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       setOrder(res.data);
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   useEffect(() => {
//     fetchOrder();
//   }, [id]);

//   if (!order) return <p>Loading...</p>;

//   const person = role === "client" ? order.freelancer : order.client;

//   // ================= STATUS HELPERS =================
// const steps = [
//   "Pending",
//   "Accepted",
//   "In Progress",
//   "Delivered",
//   "Revision Requested",
//   "Completed"
// ];
//   const currentStep = steps.indexOf(order.status);

//   const isGig = order.type === "gig";

//   // ================= STATUS UPDATE =================
//   const updateStatus = async (status) => {
//     try {
//       const res = await axios.put(
//         "http://localhost:5000/order/status",
//         { orderId: order._id, status },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       setOrder(res.data.order);
//     } catch (err) {
//       console.log(err.response?.data || err.message);
//       alert(err.response?.data?.message || "Action failed");
//     }
//   };

//   // ================= DELIVERY =================
//   const handleDeliver = async () => {
//     try {
//       const formData = new FormData();
//       formData.append("orderId", order._id);
//       formData.append("message", deliveryMsg);
//       if (file) formData.append("file", file);

//       await axios.post(
//         "http://localhost:5000/order/deliver",
//         formData,
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       setDeliveryMsg("");
//       setFile(null);
//       fetchOrder();
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   // ================= REVISION =================
//   const requestRevision = async () => {
//     const msg = prompt("Enter revision message");
//     if (!msg) return;

//     await axios.post(
//       "http://localhost:5000/order/revision",
//       { orderId: order._id, message: msg },
//       { headers: { Authorization: `Bearer ${token}` } }
//     );

//     fetchOrder();
//   };

//   // ================= PAYMENT =================
//   const payNow = async () => {
//     try {
//       const res = await axios.post(
//         "http://localhost:5000/payment/create",
//         { orderId: order._id },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       const options = {
//         key: "rzp_test_Sh322oyBl8WXxu",
//         amount: res.data.amount,
//         currency: res.data.currency,
//         order_id: res.data.id,
//         name: "WorkSphere",

//         handler: async function (response) {
//           await axios.post(
//             "http://localhost:5000/payment/verify",
//             {
//               orderId: order._id,
//               paymentId: response.razorpay_payment_id,
//               razorpayOrderId: response.razorpay_order_id,
//               razorpaySignature: response.razorpay_signature,
//             },
//             { headers: { Authorization: `Bearer ${token}` } }
//           );

//           alert("Payment Successful 🎉");
//           fetchOrder();
//         },

//         theme: { color: "#3399cc" },
//       };

//       new window.Razorpay(options).open();
//     } catch (err) {
//       console.log(err);
//       alert("Payment failed");
//     }
//   };

//   const handleReport = async () => {
//   await axios.post(
//     "http://localhost:5000/report",
//     {
//       reportedUser:
//         role === "client"
//           ? order.freelancer._id
//           : order.client._id,
//       orderId: order._id,
//       reason,
//       message,
//     },
//     { headers: { Authorization: `Bearer ${token}` } }
//   );

//   alert("Report submitted");
// };

//   return (
//     <div className="orderPage">

//       {/* ================= HEADER ================= */}
//       <h2 className="title"> Order Details</h2>

//       <div className="userCard" onClick={() => navigate(`/profile/${person?._id}`)}>
//         <img
//           src={
//             person?.profilePic
//               ? `http://localhost:5000/uploads/${person.profilePic}`
//               : "https://i.pravatar.cc/150"
//           }
//           alt="user"
//         />
//         <div>
//           <h4>{person?.name}</h4>
//           <p>{person?.email}</p>
//         </div>
//       </div>

//       {/* ================= PROGRESS ================= */}
//       <div className="card">
//         <h3>Order Progress</h3>

//         {steps.map((s, i) => (
//           <div
//             key={i}
//             style={{
//               color: i <= currentStep ? "green" : "gray",
//               fontWeight: order.status === s ? "bold" : "normal",
//             }}
//           >
//             {i + 1}. {s}
//           </div>
//         ))}
//       </div>

//       {/* ================= INFO ================= */}
//       <div className="card">
//         <h3>{order.title}</h3>
//         <p><b>Price:</b> ₹{order.price}</p>
//         <p><b>Proposal:</b> {order.proposal}</p>
//         <p><b>Status:</b> {order.status}</p>
//         <p><b>Payment:</b> {order.paymentStatus || "Unpaid"}</p>
//       </div>

//       {/* ================= FREELANCER ACTION (GIG ONLY) ================= */}
//       {role === "freelancer" && order.status === "Pending" && (
//         <div className="card">
//           <h3>Freelancer Action</h3>

//           <button onClick={() => updateStatus("Accepted")}>
//             ✅ Accept
//           </button>

//           <button onClick={() => updateStatus("Rejected")}>
//             ❌ Reject
//           </button>
//         </div>
//       )}

//       {/* ================= START WORK ================= */}
//       {role === "client" && order.status === "Accepted" && (
//         <div className="card">
//           <h3>Start Work</h3>

//           <button onClick={() => updateStatus("In Progress")}>
//             🚀 Start Work
//           </button>
//         </div>
//       )}

//       {/* ================= DELIVERY ================= */}
//       {role === "freelancer" &&
//   (order.status === "In Progress" ||
//    order.status === "Revision Requested") && (
//   <div className="card">
//     <h3>
//       {order.status === "Revision Requested"
//         ? "🔁 Submit Revision"
//         : "📦 Deliver Work"}
//     </h3>

//     <textarea
//       value={deliveryMsg}
//       onChange={(e) => setDeliveryMsg(e.target.value)}
//       placeholder={
//         order.status === "Revision Requested"
//           ? "Enter revision details..."
//           : "Enter delivery message..."
//       }
//     />

//     <input
//       type="file"
//       onChange={(e) => setFile(e.target.files[0])}
//     />

//     <button onClick={handleDeliver}>
//       {order.status === "Revision Requested"
//         ? "Submit Revision"
//         : "Submit Work"}
//     </button>
//   </div>
// )}


//       {/* ================= REVIEW ================= */}
//       {role === "client" && order.status === "Delivered" && (
//         <div className="card">
//           <h3>Review Work</h3>

//           <button onClick={() => updateStatus("Completed")}>
//             ✅ Accept & Complete
//           </button>

//           <button onClick={requestRevision}>
//             🔄 Request Revision
//           </button>
//         </div>
//       )}

//       {order.status === "Revision Requested" && order.revisionMessage && (
//   <p style={{ color: "orange" }}>
//     🔄 Revision Note: {order.revisionMessage}
//   </p>
// )}

//       {/* ================= PAYMENT ================= */}
//       {order.status === "Completed" && (
//         <div className="card">
//           <h3>Payment</h3>

//           {order.paymentStatus !== "Paid" ? (
//             <button onClick={payNow}>
//               💳 Pay Freelancer
//             </button>
//           ) : (
//             <p style={{ color: "green" }}>
//               ✅ Payment Released
//             </p>
//           )}
//         </div>
//       )}

//       {/* ================= DELIVERY HISTORY ================= */}
//       <div className="card">
//         <h3>Delivery History</h3>

//         {order.deliveries?.length === 0 && <p>No deliveries yet</p>}

//         {order.deliveries?.map((d, i) => (
//           <div key={i} className="deliveryCard">
//             <p>{d.message}</p>

//             {d.file && (
//               <a
//                 href={`http://localhost:5000/uploads/${d.file}`}
//                 target="_blank"
//                 rel="noreferrer"
//               >
//                 📎 View File
//               </a>
//             )}

//             <small>{new Date(d.date).toLocaleString()}</small>
//           </div>
//         ))}
//       </div>

//       {/* CHAT */}
//       <button
//         className="chatBtn"
//         onClick={() => navigate(`/chat/${person?._id}`)}
//       >
//         💬 Message
//       </button>

//       <button onClick={() => setShowReport(true)}>
//   🚩 Report User
// </button>

// {showReport && (
//       <ReportForm
//         order={order}
//         role={role}
//         token={token}
//         onClose={() => setShowReport(false)}
//       />
//     )}

//     </div>
//   );
// }

// export default OrderDetails;
















// import { useEffect, useState } from "react";
// import axios from "axios";
// import { useParams, useNavigate } from "react-router-dom";
// import "../styles/orderDetails.css";
// import ReportForm from "../components/ReportForm";
// import Chat from "../components/Chat"; // ✅ ADDED

// function OrderDetails() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [order, setOrder] = useState(null);
//   const [deliveryMsg, setDeliveryMsg] = useState("");
//   const [file, setFile] = useState(null);
//   const [showReport, setShowReport] = useState(false);

//   const token = localStorage.getItem("token");
//   const role = localStorage.getItem("role");

//   // ✅ SAFE USER + FALLBACK (ADDED)
//   let user = null;
//   try {
//     const userData = localStorage.getItem("currentUser");
//     user =
//       userData && userData !== "undefined"
//         ? JSON.parse(userData)
//         : null;
//   } catch {
//     user = null;
//   }

//   const userId = user?._id || localStorage.getItem("userId");

//   // ================= FETCH ORDER =================
//   const fetchOrder = async () => {
//     try {
//       const res = await axios.get(
//         `http://localhost:5000/order/${id}`,
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       setOrder(res.data);
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   useEffect(() => {
//     fetchOrder();
//   }, [id]);

//   if (!order) return <p>Loading...</p>;

//   const person = role === "client" ? order.freelancer : order.client;

//   const steps = [
//     "Pending",
//     "Accepted",
//     "In Progress",
//     "Delivered",
//     "Revision Requested",
//     "Completed"
//   ];

//   const currentStep = steps.indexOf(order.status);

//   const isGig = order.type === "gig";

//   // ================= STATUS UPDATE =================
//   const updateStatus = async (status) => {
//   try {
//     await axios.put(
//       "http://localhost:5000/order/status",
//       { orderId: order._id, status },
//       { headers: { Authorization: `Bearer ${token}` } }
//     );

//     fetchOrder();
//   } catch (err) {
//     console.log(err.response?.data || err.message);
//     alert(err.response?.data?.message || "Action failed");
//   }
// };

//   // ================= DELIVERY =================
//   const handleDeliver = async () => {
//     try {
//       const formData = new FormData();
//       formData.append("orderId", order._id);
//       formData.append("message", deliveryMsg);
//       if (file) formData.append("file", file);

//       await axios.post(
//         "http://localhost:5000/order/deliver",
//         formData,
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       setDeliveryMsg("");
//       setFile(null);
//       fetchOrder();
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   // ================= REVISION =================
//   const requestRevision = async () => {
//     const msg = prompt("Enter revision message");
//     if (!msg) return;

//     await axios.post(
//       "http://localhost:5000/order/revision",
//       { orderId: order._id, message: msg },
//       { headers: { Authorization: `Bearer ${token}` } }
//     );

//     fetchOrder();
//   };

//   // ================= PAYMENT =================
//   const payNow = async () => {
//     try {
//       const res = await axios.post(
//         "http://localhost:5000/payment/create",
//         { orderId: order._id },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       const options = {
//         key: "rzp_test_Sh322oyBl8WXxu",
//         amount: res.data.amount,
//         currency: res.data.currency,
//         order_id: res.data.id,
//         name: "WorkSphere",

//         handler: async function (response) {
//           await axios.post(
//             "http://localhost:5000/payment/verify",
//             {
//               orderId: order._id,
//               paymentId: response.razorpay_payment_id,
//               razorpayOrderId: response.razorpay_order_id,
//               razorpaySignature: response.razorpay_signature,
//             },
//             { headers: { Authorization: `Bearer ${token}` } }
//           );

//           alert("Payment Successful 🎉");
//           fetchOrder();
//         },

//         theme: { color: "#3399cc" },
//       };

//       new window.Razorpay(options).open();
//     } catch (err) {
//       console.log(err);
//       alert("Payment failed");
//     }
//   };

//   const handleReport = async () => {
//     await axios.post(
//       "http://localhost:5000/report",
//       {
//         reportedUser:
//           role === "client"
//             ? order.freelancer._id
//             : order.client._id,
//         orderId: order._id,
//         reason,
//         message,
//       },
//       { headers: { Authorization: `Bearer ${token}` } }
//     );

//     alert("Report submitted");
//   };

//   return (
//     <div className="orderPage">

//       <h2 className="title">📦 Order Details</h2>

//       <div className="userCard" onClick={() => navigate(`/profile/${person?._id}`)}>
//         <img
//           src={
//             person?.profilePic
//               ? `http://localhost:5000/uploads/${person.profilePic}`
//               : "https://i.pravatar.cc/150"
//           }
//           alt="user"
//         />
//         <div>
//           <h4>{person?.name}</h4>
//           <p>{person?.email}</p>
//         </div>
//       </div>

//       <div className="card">
//         <h3>Order Progress</h3>
//         {steps.map((s, i) => (
//           <div
//             key={i}
//             style={{
//               color: i <= currentStep ? "green" : "gray",
//               fontWeight: order.status === s ? "bold" : "normal",
//             }}
//           >
//             {i + 1}. {s}
//           </div>
//         ))}
//       </div>

//       <div className="card">
//         <h3>{order.title}</h3>
//         <p><b>Price:</b> ₹{order.price}</p>
//         <p><b>Proposal:</b> {order.proposal}</p>
//         <p><b>Status:</b> {order.status}</p>
//         <p><b>Payment:</b> {order.paymentStatus || "Unpaid"}</p>
//       </div>

//       {role === "freelancer" && order.status === "Pending" && (
//         <div className="card">
//           <h3>Freelancer Action</h3>
//           <button onClick={() => updateStatus("Accepted")}>✅ Accept</button>
//           <button onClick={() => updateStatus("Rejected")}>❌ Reject</button>
//         </div>
//       )}

//       {role === "client" && order.status === "Accepted" && (
//         <div className="card">
//           <h3>Start Work</h3>
//           <button onClick={() => updateStatus("In Progress")}>🚀 Start Work</button>
//         </div>
//       )}

//       {/* DELIVERY + REVIEW + PAYMENT — unchanged */}
//         {/* ================= DELIVERY ================= */}
//       {role === "freelancer" &&
//   (order.status === "In Progress" ||
//    order.status === "Revision Requested") && (
//   <div className="card">
//     <h3>
//       {order.status === "Revision Requested"
//         ? "🔁 Submit Revision"
//         : "📦 Deliver Work"}
//     </h3>

//     <textarea
//       value={deliveryMsg}
//       onChange={(e) => setDeliveryMsg(e.target.value)}
//       placeholder={
//         order.status === "Revision Requested"
//           ? "Enter revision details..."
//           : "Enter delivery message..."
//       }
//     />

//     <input
//       type="file"
//       onChange={(e) => setFile(e.target.files[0])}
//     />

//     <button onClick={handleDeliver}>
//       {order.status === "Revision Requested"
//         ? "Submit Revision"
//         : "Submit Work"}
//     </button>
//   </div>
// )}



//   {/* ================= REVIEW ================= */}
//       {role === "client" && order.status === "Delivered" && (
//         <div className="card">
//           <h3>Review Work</h3>

//           <button onClick={() => updateStatus("Completed")}>
//             ✅ Accept & Complete
//           </button>

//           <button onClick={requestRevision}>
//             🔄 Request Revision
//           </button>
//         </div>
//       )}

//       {order.status === "Revision Requested" && order.revisionMessage && (
//   <p style={{ color: "orange" }}>
//     🔄 Revision Note: {order.revisionMessage}
//   </p>
// )}



//       {/* ================= PAYMENT ================= */}
//       {order.status === "Completed" && (
//   <div className="card">
//     <h3>Payment</h3>
//     <p style={{ color: "green" }}>
//       ✅ Escrow released successfully
//     </p>
//   </div>
// )}




//        {/* ================= DELIVERY HISTORY ================= */}
//       <div className="card">
//         <h3>Delivery History</h3>

//         {order.deliveries?.length === 0 && <p>No deliveries yet</p>}

//         {order.deliveries?.map((d, i) => (
//           <div key={i} className="deliveryCard">
//             <p>{d.message}</p>

//             {d.file && (
//               <a
//                 href={`http://localhost:5000/uploads/${d.file}`}
//                 target="_blank"
//                 rel="noreferrer"
//               >
//                 📎 View File
//               </a>
//             )}

//             <small>{new Date(d.date).toLocaleString()}</small>
//           </div>
//         ))}
//       </div>

//       {/* KEEP YOUR BUTTON */}
//       <button
//         className="chatBtn"
//         onClick={() => navigate(`/chat/${order._id}`)}
//       >
//         💬 Message
//       </button>

//       {/* ✅ NEW CHAT ADDED */}
//       {/* {order && (
//         <div className="card">
//           <h3>💬 Order Chat</h3>
//           <Chat orderId={order._id} userId={userId} />
//         </div>
//       )} */}

//       <button onClick={() => setShowReport(true)}>🚩 Report User</button>

//       {showReport && (
//         <ReportForm
//           order={order}
//           role={role}
//           token={token}
//           onClose={() => setShowReport(false)}
//         />
//       )}
//     </div>
//   );
// }

// export default OrderDetails;










import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "../styles/orderDetails.css";
import ReportForm from "../components/ReportForm";

function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [deliveryMsg, setDeliveryMsg] = useState("");
  const [file, setFile] = useState(null);
  const [showReport, setShowReport] = useState(false);
  const [timeLeft, setTimeLeft] = useState("");

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // ================= FETCH ORDER =================
  const fetchOrder = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/order/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setOrder(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [id]);

  // ================= COUNTDOWN =================
  useEffect(() => {
    if (!order?.deadline) {
      setTimeLeft("");
      return;
    }

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const deadline = new Date(order.deadline).getTime();

      const distance = deadline - now;

      if (distance <= 0) {
        setTimeLeft("Time expired");
        clearInterval(timer);
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) / (1000 * 60)
      );
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft(`${days}d ${hours}h ${minutes}m ${seconds}s`);
    }, 1000);

    return () => clearInterval(timer);
  }, [order?.deadline]);

  if (!order) return <p>Loading...</p>;

  const person = role === "client" ? order.freelancer : order.client;

  const steps = [
    "Pending",
    "Accepted",
    "In Progress",
    "Delivered",
    "Revision Requested",
    "Completed",
  ];

  const currentStep = steps.indexOf(order.status);

  const isDeadlineExpired =
    order?.deadline &&
    new Date().getTime() >= new Date(order.deadline).getTime();

  // ================= STATUS UPDATE =================
  const updateStatus = async (status) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: `Change order status to "${status}"?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes",
      cancelButtonText: "Cancel",
    });

    if (!confirm.isConfirmed) return;

    try {
      await axios.put(
        "http://localhost:5000/order/status",
        { orderId: order._id, status },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      await Swal.fire({
        icon: "success",
        title: "Updated",
        text: `Order status changed to ${status}`,
        timer: 1500,
        showConfirmButton: false,
      });

      fetchOrder();
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Failed",
        text: err.response?.data?.message || "Action failed",
      });
    }
  };

  // ================= DELIVERY =================
  const handleDeliver = async () => {
    if (!deliveryMsg.trim()) {
      Swal.fire("Message required", "", "warning");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("orderId", order._id);
      formData.append("message", deliveryMsg);
      if (file) formData.append("file", file);

      await axios.post("http://localhost:5000/order/deliver", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setDeliveryMsg("");
      setFile(null);

      Swal.fire({
        icon: "success",
        title: "Work submitted",
        timer: 1400,
        showConfirmButton: false,
      });

      fetchOrder();
    } catch (err) {
      console.log(err);
    }
  };


  const requestRevision = async () => {
    const { value } = await Swal.fire({
      title: "Revision request",
      input: "textarea",
      inputLabel: "Enter revision details",
      inputPlaceholder: "Write your revision message...",
      showCancelButton: true,
    });

    if (!value) return;

    await axios.post(
      "http://localhost:5000/order/revision",
      { orderId: order._id, message: value },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    fetchOrder();
  };

  // ================= REFUND =================
  const handleRefund = async () => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "Refund money back to client wallet?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, refund",
      cancelButtonText: "Cancel",
    });

    if (!confirm.isConfirmed) return;

    try {
      await axios.post(
        "http://localhost:5000/order/refund",
        { orderId: order._id },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      Swal.fire({
        icon: "success",
        title: "Refund successful",
        timer: 1500,
        showConfirmButton: false,
      });

      fetchOrder();
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Refund failed",
        text: err.response?.data?.message || "Refund failed",
      });
    }
  };

  return (
    <div className="orderPage">
      {/* HEADER */}
      <div className="orderHeader">
        <div>
          <h1 className="pageTitle">Order Details</h1>
          <p className="orderSubTitle">{order.title}</p>
        </div>

        <div className={`statusBadge status-${order.status.replace(/\s/g, "")}`}>
          {order.status}
        </div>
      </div>

      <div className="topGrid">
        {/* LEFT SIDE */}
        <div>
          {/* USER */}
          <div
            className="panel userCard"
            onClick={() => navigate(`/profile/${person?._id}`)}
            style={{ cursor: "pointer" }}
          >
            <img
              className="userImage"
              src={
                person?.profilePic
                  ? `http://localhost:5000/uploads/${person.profilePic}`
                  : "https://i.pravatar.cc/150"
              }
              alt="user"
            />

            <div className="userInfo">
              <h4>{person?.name}</h4>
              <p>{person?.email}</p>
            </div>
          </div>

          {/* PROGRESS */}
          <div className="panel">
            <h3 className="sectionTitle">Order Progress</h3>

            <div className="progressGrid">
              {steps.map((step, i) => (
                <div
                  key={i}
                  className={`progressStep ${
                    i < currentStep
                      ? "done"
                      : i === currentStep
                      ? "current"
                      : ""
                  }`}
                >
                  <div className="stepCircle">{i + 1}</div>
                  {step}
                </div>
              ))}
            </div>
          </div>

          {/* DETAILS */}
          <div className="panel">
            <h3 className="sectionTitle">Order Information</h3>

            <div className="detailGrid">
              <div className="detailBox">
                <span>Price</span>
                ₹{order.price}
              </div>

              <div className="detailBox">
                <span>Duration</span>
                {order.duration}
              </div>

              <div className="detailBox">
                <span>Payment</span>
                {order.paymentStatus || "Unpaid"}
              </div>

              <div className="detailBox">
                <span>Escrow</span>
                {order.escrowStatus}
              </div>
            </div>

            {order.deadline && (
              <div className="proposalBox">
                <span>Deadline</span>
                {new Date(order.deadline).toLocaleString()}
              </div>
            )}

            <div className="proposalBox">
              <span>Proposal</span>
              {order.proposal}
            </div>
          </div>

          {/* DELIVERY ACTION */}
          {role === "freelancer" &&
            (order.status === "In Progress" ||
              order.status === "Revision Requested") && (
              <div className="panel">
                <h3 className="sectionTitle">
                  {order.status === "Revision Requested"
                    ? "Submit Revision"
                    : "Submit Work"}
                </h3>

                <textarea
                  value={deliveryMsg}
                  onChange={(e) => setDeliveryMsg(e.target.value)}
                  placeholder="Enter delivery message..."
                  style={{
                    width: "100%",
                    minHeight: "120px",
                    padding: "12px",
                    borderRadius: "12px",
                    border: "1px solid #ddd",
                    marginBottom: "12px",
                  }}
                />

                <input
                  type="file"
                  onChange={(e) => setFile(e.target.files[0])}
                  style={{ marginBottom: "12px" }}
                />

                <button className="primaryBtn" onClick={handleDeliver}>
                  Submit Work
                </button>
              </div>
            )}

          {/* DELIVERY HISTORY */}
          <div className="panel">
            <h3 className="sectionTitle">Delivery History</h3>

            {order.deliveries?.length === 0 && (
              <p className="mutedText">No deliveries yet</p>
            )}

            {order.deliveries?.map((d, i) => (
              <div key={i} className="deliveryItem">
                <p>{d.message}</p>

                {d.file && (
                  <a
                    href={`http://localhost:5000/uploads/${d.file}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    📎 View File
                  </a>
                )}

                <small>{new Date(d.date).toLocaleString()}</small>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div>
          <div className="panel stickyPanel">
            <h3 className="sectionTitle">Actions</h3>

            {order.status === "In Progress" && order.deadline && (
              <div className="timerBox">
                ⏳ Time Left
                <br />
                {timeLeft}
              </div>
            )}

            <div className="actionGroup">
              {role === "freelancer" && order.status === "Pending" && (
                <>
                  <button
                    className="primaryBtn fullBtn"
                    onClick={() => updateStatus("Accepted")}
                  >
                    Accept
                  </button>

                  <button
                    className="dangerBtn fullBtn"
                    onClick={() => updateStatus("Rejected")}
                  >
                    Reject
                  </button>
                </>
              )}

              {role === "client" && order.status === "Accepted" && (
                <button
                  className="primaryBtn fullBtn"
                  onClick={() => updateStatus("In Progress")}
                >
                  Start Work
                </button>
              )}

              {role === "client" && order.status === "Delivered" && (
                <>
                  <button
                    className="primaryBtn fullBtn"
                    onClick={() => updateStatus("Completed")}
                  >
                    Accept & Complete
                  </button>

                  <button
                    className="secondaryBtn fullBtn"
                    onClick={requestRevision}
                  >
                    Request Revision
                  </button>
                </>
              )}

              {role === "client" &&
                order.status === "In Progress" &&
                order.escrowStatus === "Held" &&
                isDeadlineExpired && (
                  <button className="dangerBtn fullBtn" onClick={handleRefund}>
                    Get Refund
                  </button>
                )}

              <button
                className="secondaryBtn fullBtn"
                onClick={() => navigate(`/chat/${order._id}`)}
              >
                Message
              </button>

              <button
                className="secondaryBtn fullBtn"
                onClick={() => setShowReport(true)}
              >
                Report User
              </button>
            </div>
          </div>
        </div>
      </div>

      {showReport && (
        <ReportForm
          order={order}
          role={role}
          token={token}
          onClose={() => setShowReport(false)}
        />
      )}
    </div>
  );
}

export default OrderDetails;