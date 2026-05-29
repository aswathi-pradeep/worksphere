import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  const [signupRole, setSignupRole] = useState("client");

  const [user, setUser] = useState(null);

  const [showOtp, setShowOtp] = useState(false);


  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    const userId = localStorage.getItem("userId");

    if (token && role && userId) {
      setUser({ token, role, userId });
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        showLogin,
        setShowLogin,
        showSignup,
        setShowSignup,
        signupRole,
        setSignupRole,
        user,
        setUser,
        showOtp, 
        setShowOtp 
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}