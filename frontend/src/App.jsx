
import { Routes,Route } from "react-router-dom";
import Layout from "./components/Layout";

// import Navbar from "./components/Navbar";
import Signup from "./pages/Signup";
import VerifyOtp from './pages/VerifyOtp'
import Home from "./pages/Home";
import Login from "./pages/Login";
import ClientDashboard from "./pages/ClientDashboard";
import FreelancerDashboard from "./pages/FreelancerDashboard";
import CreateGig from "./pages/CreateGig";
import BrowseGigs from "./pages/BrowsGigs";
import GigDetails from "./pages/GigDetails";
import CreateJob from "./pages/createJob";
import BrowseJobs from "./pages/BrowsJobs";
import MyJobs from "./pages/MyJobs";
import ViewApplications from "./pages/ViewApplications";
import MyApplications from "./pages/MyApplications";
import MyOrders from "./pages/MyOrders";
import Profile from "./pages/Profile";
import Notifications from "./pages/Notifications";
import JobDetails from "./pages/JobDetails";
import MyActivity from "./pages/MyActivity";
import OrderDetails from "./pages/OrderDetails";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoutes";
import AuthModal from "./components/AuthModal";
import AcceptedApplication from "./pages/AcceptedApplication";
import Wishlist from "./pages/Wishlist";
import EditJob from "./pages/EditJob";
import CreateJobWizard from "./pages/CreateJobWizard";
import AdminDashboard from "./pages/AdminDashboard"
import AdminUsers from "./pages/AdminUsers"
import AdminOrders from "./pages/AdminOrders"
import HowToPostJob from "./pages/HowToPostJob";
// import Footer from "./components/Footer";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import PaymentsDashboard from "./pages/PaymentsDashboard";
import Wallet from "./pages/Wallet";
import AdminWallet from "./components/AdminWallet";
import AdminReports from "./pages/AdminReports";
import AdminUserOrders from "./pages/AdminUserOrders";
import AdminOrderDetails from "./pages/AdminOrderDetails";
import ChatPage from "./components/ChatPage";
import About from "./pages/About";
import Contact from "./pages/Contact";
function App() {
   const { user } = useContext(AuthContext);
  return (
    <>
    
     <AuthModal/>
<Routes>

  <Route element={<Layout/>}>

  <Route
          path="/"
          element={
            !user ? (
              <Home />
            ) : user.role === "client" ? (
              <ClientDashboard />
            ) : (
              <FreelancerDashboard />
            )
          }
        />
  <Route path="/signup" element={<Signup/>}/>
  <Route path="/verify" element={<VerifyOtp/>}/>
  <Route path="/login" element={<Login/>}/> 


  <Route path="/client-dashboard" element={
    <ProtectedRoute roleRequired="client">
      <ClientDashboard/>
    </ProtectedRoute>
    }
    />

  {/* <Route path="/create-job" element={
    <ProtectedRoute roleRequired="client">
      <CreateJob/>
    </ProtectedRoute>
  }
   /> */}

    <Route path="/my-jobs" element={
      <ProtectedRoute roleRequired="client">
        <MyJobs />
      </ProtectedRoute>
    }
     />


  <Route path="/freelancer-dashboard" element={
    <ProtectedRoute roleRequired="freelancer">
      <FreelancerDashboard/>
    </ProtectedRoute>
    }
    />

  <Route path="/create-gig" element={
    <ProtectedRoute roleRequired="freelancer">
      <CreateGig/>
    </ProtectedRoute>
  }
   />

  <Route path="/my-applications" element={
    <ProtectedRoute roleRequired="freelancer">
      <MyApplications />
    </ProtectedRoute>
    }
     />

     <Route path="/payments" element={
  <ProtectedRoute roleRequired="freelancer">
    <PaymentsDashboard/>
  </ProtectedRoute>
} />

 
  <Route path="/applications/:jobId" element={
    <ProtectedRoute>
      <ViewApplications />
    </ProtectedRoute>
    } />

  <Route path="/orders" element={
    <ProtectedRoute>
      <MyOrders/>
    </ProtectedRoute>
  } />

  <Route path="/profile/:id" element={
    <ProtectedRoute>
      <Profile/>
    </ProtectedRoute>
  } />
  <Route path="/notifications" element={
    <ProtectedRoute>
      <Notifications/>
    </ProtectedRoute>
  } />
  <Route path="/job/:id" element={<JobDetails />} />
  
  <Route path="/myactivity" element={
    <ProtectedRoute>
      <MyActivity/>
    </ProtectedRoute>
  } />

  <Route path="/order/:id" element={<OrderDetails/>} />

  <Route path="/gigs" element={<BrowseGigs/>} />
  <Route path="/gig/:id" element={ <ProtectedRoute><GigDetails /></ProtectedRoute>} />
  <Route path="/jobs" element={<BrowseJobs/>} />

  <Route path="/application/:id" element={<ProtectedRoute><AcceptedApplication /> </ProtectedRoute>} />

  <Route path="/wishlist" element={<ProtectedRoute><Wishlist /></ProtectedRoute>} />

  <Route path="/edit-job/:id" element={<EditJob />} />

  <Route path="/create-job" element={<ProtectedRoute><CreateJobWizard/></ProtectedRoute> }/>

  <Route path="how-to-post-job" element={<HowToPostJob/>}/>

  <Route path="/about" element={<About />} />
  
  <Route path="/contact" element={<Contact />} />

  
  <Route path="/wallet" element={<ProtectedRoute><Wallet/></ProtectedRoute>}/>

<Route path="/chat/:orderId" element={<ProtectedRoute><ChatPage /></ProtectedRoute>} />

</Route>



<Route>

  
<Route path="/admin" element={
  <ProtectedRoute roleRequired="admin">
    <AdminDashboard/>
  </ProtectedRoute>
} />

<Route path="/admin/users" element={
  <ProtectedRoute roleRequired="admin">
    <AdminUsers/>
  </ProtectedRoute>
} />

<Route path="/admin/orders" element={
  <ProtectedRoute roleRequired="admin">
    <AdminOrders/>
  </ProtectedRoute>
} />

<Route path="/admin/wallet" element={
  <ProtectedRoute roleRequired="admin">
    <AdminWallet/>
  </ProtectedRoute>
} />

<Route path="/admin/reports" element={
  <ProtectedRoute roleRequired="admin">
    <AdminReports/>
  </ProtectedRoute>
} />
 
 <Route path="/admin/user-orders/:id" element={
  <ProtectedRoute roleRequired="admin"> <AdminUserOrders /> </ProtectedRoute>} />

<Route path="/admin/order/:id" element={<ProtectedRoute roleRequired="admin"><AdminOrderDetails /> </ProtectedRoute>} />
</Route>

</Routes>
 

  
  </>
  );
}

export default App;