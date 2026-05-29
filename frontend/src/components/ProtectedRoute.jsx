// import { Navigate } from "react-router-dom";
// import { useContext, useEffect } from "react";
// import { AuthContext } from "../context/AuthContext";

// function ProtectedRoute({ children, roleRequired }) {
//   const token = localStorage.getItem("token");
//   const role = localStorage.getItem("role");
//   const { setShowLogin } = useContext(AuthContext);

//   // ✅ Trigger popup safely
//   useEffect(() => {
//     if (!token) {
//       setShowLogin(true);
//     }
//   }, [token]);

//   // ❌ Not logged in → just block UI
//   if (!token) return null;

//   // ❌ Wrong role
//   if (roleRequired && role !== roleRequired) {
//     return <Navigate to="/" />;
//   }

//   // ✅ Allowed
//   return children;
// }

// export default ProtectedRoute;











import { Navigate } from "react-router-dom";
import { useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";

function ProtectedRoute({ children, roleRequired }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const { setShowLogin } = useContext(AuthContext);

  useEffect(() => {
    if (!token) {
      setShowLogin(true);
    }
  }, [token]);

  if (!token) return null;

  if (roleRequired && role !== roleRequired) {
    return <Navigate to="/" />;
  }

  return children;
}

export default ProtectedRoute;