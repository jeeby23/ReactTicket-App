import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import Login from "./Pages/auth/Login";
import Signup from "./Pages/auth/Signup";
import DashboardLayout from "@/Layouts/DashboardLayout";  // the layout you created
import Dashboard from "@/pages/Dashboard";
import Tickets from "@/pages/Tickets";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* DashboardLayout wraps Dashboard and Tickets */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />           {/* default child for /dashboard */}
          <Route path="tickets" element={<Tickets/>} />    {/* /dashboard/tickets */}
        </Route>
    
        {/* fallback or 404 route can go here */}
      </Routes>
    </Router>
  );
}

export default App;