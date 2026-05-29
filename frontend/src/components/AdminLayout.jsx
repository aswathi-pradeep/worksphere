import { Link,useNavigate } from "react-router-dom";
import "../styles/admin.css";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";


export default function AdminLayout({ children }) {
  
   const navigate = useNavigate();
  const { setUser } = useContext(AuthContext);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("userId");
    localStorage.removeItem("user");

    // reset context
    setUser(null);
     navigate("/");
  }

  return (
    <div className="admin-container">

      <div className="sidebar">
        <h2>Admin Panel</h2>

        <Link to="/admin">📊 Dashboard</Link>
        <Link to="/admin/users">Users</Link>
        <Link to="/admin/orders">Orders</Link>
        <Link to="/admin/wallet">wallet</Link>

        
        <button onClick={() => navigate("/admin/reports")}>
           Reports
        </button>

        <button className="logout-btn" onClick={handleLogout}>
           Logout
        </button>

      </div>

      <div className="main">{children}</div>
    </div>
  );
}