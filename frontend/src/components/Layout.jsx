import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar"
import Footer from "../components/Footer";

function Layout() {
  const location = useLocation();

  //  Hide layout for admin pages
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <>
      {/* NAVBAR */}
      {!isAdminRoute && <Navbar />}

      {/* PAGE CONTENT */}
      <main style={{ minHeight: "80vh" }}>
        <Outlet />
      </main>

      {/* FOOTER */}
      {!isAdminRoute && <Footer />}
    </>
  );
}

export default Layout;