// import { useState, useRef, useEffect, useContext } from "react";
// import { useNavigate, NavLink } from "react-router-dom";
// import { AuthContext } from "../context/AuthContext";

// import axios from "axios";
// import "../styles/navbar.css";

// function Navbar() {
//   const navigate = useNavigate();
//   const { setShowLogin } = useContext(AuthContext);

//   const [showMenu, setShowMenu] = useState(false);
//   const [showProfile, setShowProfile] = useState(false);
//   const [unreadCount, setUnreadCount] = useState(0);
//   const [loading, setLoading] = useState(true);

//   const { user,setUser } = useContext(AuthContext);

//   const menuRef = useRef();
//   const profileRef = useRef();

//   const role = localStorage.getItem("role");
//   const userId = localStorage.getItem("userId");

//   // 🔥 CLOSE DROPDOWN
//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (menuRef.current && !menuRef.current.contains(e.target)) {
//         setShowMenu(false);
//       }
//       if (profileRef.current && !profileRef.current.contains(e.target)) {
//         setShowProfile(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   // 👤 FETCH USER
//   useEffect(() => {
//     const fetchUser = async () => {
//       try {
//         const token = localStorage.getItem("token");
//         if (!token) return;

//         const res = await axios.get(
//           "http://localhost:5000/user/profile",
//           {
//             headers: { Authorization: `Bearer ${token}` },
//           }
//         );

//         setUser(res.data);
//       } catch (err) {
//         console.log(err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchUser();
//   }, []);

//   // 🔔 NOTIFICATIONS
//   useEffect(() => {
//     const fetchUnread = async () => {
//       try {
//         const token = localStorage.getItem("token");
//         if (!token) return;

//         const res = await axios.get(
//           "http://localhost:5000/notifications/unread-count",
//           {
//             headers: { Authorization: `Bearer ${token}` },
//           }
//         );

//         setUnreadCount(res.data.count);
//       } catch (err) {
//         console.log(err);
//       }
//     };

//     fetchUnread();
//   }, []);

//  const handleLogout = () => {
//   localStorage.removeItem("token");
//   localStorage.removeItem("role");
//   localStorage.removeItem("userId");

//   setUser(null);
//   setShowLogin(false); // optional but useful

//   navigate("/");
// };

//   return (
//     <div className="navbar">

//       {/* LOGO */}
//      <div className="nav-left" onClick={() => navigate("/")}>
//         WorkSphere
//      </div>

    
    

//       {/* RIGHT */}
// <div className="nav-right">

//   {/* LINKS */}
//   <div className="nav-links">
//     {/* {role === "client" && <NavLink to="/gigs">Gigs</NavLink>}
//     {role === "freelancer" && <NavLink to="/jobs">Jobs</NavLink>} */}

    
//     <NavLink to="/about">Know about us</NavLink>
//     <NavLink to="/contact">Contact Us</NavLink>
//   </div>

  

//   {/* 🔔 NOTIFICATIONS */}
//   {userId && (
//     <div className="icon" onClick={() => navigate("/notifications")}>
//       🔔
//       {unreadCount > 0 && <span className="badge">{unreadCount}</span>}
//     </div>
//   )}

//   {/* ☰ MENU */}
//   {userId && (
//     <div
//       className="icon"
//       ref={menuRef}
//       onClick={() => setShowMenu(!showMenu)}
//     >
//       ☰
//       {showMenu && (
//         <div className="dropdown">
//           {role === "client" && (
//             <>
//               <p onClick={() => navigate("/create-job")}>Post Job</p>
//               <p onClick={() => navigate("/my-jobs")}>My Jobs</p>
//             </>
//           )}

//           {role === "freelancer" && (
//             <>
//               <p onClick={() => navigate("/create-gig")}>Create Gig</p>
//               <p onClick={() => navigate("/my-applications")}>Applications</p>

//             </>
//           )}

//           <p onClick={() => navigate("/orders")}>Orders</p>
//           <p onClick={()=> navigate("/myactivity")}>MyActivity</p>
//           <p onClick={()=> navigate("/wishlist")}>Wishlist❤️</p>
//           <p onClick={() => navigate("/wallet")}>Wallet</p>

         
//         </div>
//       )}
//     </div>
//   )}

  
//         {/* 👤 PROFILE */}
//         {userId ? (
//           <div
//             className="profile"
//             ref={profileRef}
//             onClick={() => setShowProfile(!showProfile)}
//           >

//             {/* SHIMMER */}
//             {loading ? (
//               <div className="avatar shimmer"></div>
//             ) : (
//               <div className="avatar-wrapper">
//                 <img
//                   src={
//                     user?.profilePic
//                       ? `http://localhost:5000/uploads/${user.profilePic}`
//                       : "/default.png"
//                   }
//                   alt="profile"
//                   className="avatar"
//                 />
//                 <span className="online-dot"></span>
//               </div>
//             )}

//             {/* DROPDOWN */}
//             {showProfile && (
//               <div className="dropdown profile-dropdown">
//                 <p onClick={() => navigate(`/profile/${userId}`)}>Profile</p>
//                 <p onClick={() => navigate("/orders")}>Orders</p>
//                 <p onClick={handleLogout}>Logout</p>
//               </div>
//             )}
//           </div>
//         ) : (
//           <button onClick={() => setShowLogin(true)}>Sign In</button>
//         )}
//       </div>
//     </div>
//   );
// }

// export default Navbar;











import { useState, useRef, useEffect, useContext } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";
import "../styles/navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const { setShowLogin } = useContext(AuthContext);

  const [showMenu, setShowMenu] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showMobileNav, setShowMobileNav] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const { user, setUser } = useContext(AuthContext);

  const menuRef = useRef();
  const profileRef = useRef();

  const role = localStorage.getItem("role");
  const userId = localStorage.getItem("userId");

  // close dropdowns
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowMenu(false);
      }

      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowProfile(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // fetch user
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        const res = await axios.get(
          "http://localhost:5000/user/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setUser(res.data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  // notifications
  useEffect(() => {
    const fetchUnread = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        const res = await axios.get(
          "http://localhost:5000/notifications/unread-count",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setUnreadCount(res.data.count);
      } catch (err) {
        console.log(err);
      }
    };

    fetchUnread();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("userId");

    setUser(null);
    setShowLogin(false);
    navigate("/");
  };

  return (
    <div className="navbar">
      {/* LEFT */}
      <div className="nav-left" onClick={() => navigate("/")}>
        WorkSphere
      </div>

      {/* SEARCH */}
      {/* <div className="nav-search">
        <input placeholder="Search jobs, gigs..." />
      </div> */}

      {/* RIGHT */}
      <div className="nav-right">
        {/* DESKTOP LINKS */}
        <div className="nav-links">
          <NavLink to="/about">Know about us</NavLink>
          <NavLink to="/contact">Contact Us</NavLink>
        </div>

        {/* MOBILE TOGGLE */}
        <div
          className="mobile-toggle"
          onClick={() => setShowMobileNav(!showMobileNav)}
        >
          ☰
        </div>

        {/* NOTIFICATION */}
        {userId && (
          <div
            className="icon"
            onClick={() => navigate("/notifications")}
          >
            🔔
            {unreadCount > 0 && (
              <span className="badge">{unreadCount}</span>
            )}
          </div>
        )}

        {/* MENU */}
        {userId && (
          <div
            className="icon"
            ref={menuRef}
            onClick={() => setShowMenu(!showMenu)}
          >
            ☰

            {showMenu && (
              <div className="dropdown">
                {role === "client" && (
                  <>
                    <p onClick={() => navigate("/create-job")}>
                      Post Job
                    </p>
                    <p onClick={() => navigate("/my-jobs")}>
                      My Jobs
                    </p>
                  </>
                )}

                {role === "freelancer" && (
                  <>
                    <p onClick={() => navigate("/create-gig")}>
                      Create Gig
                    </p>
                    <p
                      onClick={() =>
                        navigate("/my-applications")
                      }
                    >
                      Applications
                    </p>
                  </>
                )}

                <p onClick={() => navigate("/orders")}>Orders</p>
                <p onClick={() => navigate("/myactivity")}>
                  My Activity
                </p>
                <p onClick={() => navigate("/wishlist")}>
                  Wishlist ❤️
                </p>
                <p onClick={() => navigate("/wallet")}>Wallet</p>
              </div>
            )}
          </div>
        )}

        {/* PROFILE */}
        {userId ? (
          <div
            className="profile"
            ref={profileRef}
            onClick={() => setShowProfile(!showProfile)}
          >
            {loading ? (
              <div className="avatar shimmer"></div>
            ) : (
              <div className="avatar-wrapper">
                <img
                  src={
                    user?.profilePic
                      ? `http://localhost:5000/uploads/${user.profilePic}`
                      : "/default.png"
                  }
                  alt="profile"
                  className="avatar"
                />
                <span className="online-dot"></span>
              </div>
            )}

            {showProfile && (
              <div className="dropdown profile-dropdown">
                <p
                  onClick={() =>
                    navigate(`/profile/${userId}`)
                  }
                >
                  Profile
                </p>
                <p onClick={() => navigate("/orders")}>
                  Orders
                </p>
                <p onClick={handleLogout}>Logout</p>
              </div>
            )}
          </div>
        ) : (
          <button onClick={() => setShowLogin(true)}>
            Sign In
          </button>
        )}
      </div>

      {/* MOBILE NAV */}
      {showMobileNav && (
        <div className="mobile-nav">
          <NavLink to="/about">Know about us</NavLink>
          <NavLink to="/contact">Contact Us</NavLink>
        </div>
      )}
    </div>
  );
}

export default Navbar;








