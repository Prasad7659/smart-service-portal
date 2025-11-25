import './App.css'

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Footer from './components/common/Footer'
import Navbar from './components/common/Navbar'
import Login from './components/auth/Login'
import Register from './components/auth/Register'
import ForgotPassword from './components/auth/ForgotPassword'
import ProtectedRoute from './components/ProtectedRoute'

import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'

import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import { loginUser, sendOtp, resetPassword } from "./api/authService";


function App() {
  //handle login
  const { login } = useContext(AuthContext);
   const handleLogin = async (values) => {
    console.log("API CALL → login values:", values);

    try {
      const res = await loginUser(values);

      // Save in context + localStorage
      login(res.user, res.token);

      // Navigate to dashboard
      window.location.href = "/dashboard";

    } catch (error) {
      console.error("Login failed:", error);
      alert("Invalid credentials");
    }
  };

  //handle forgot password
  const handleForgot = async (values) => {
  try {
    // Step 1 → sending OTP
    if (values.email) {
      console.log("Sending OTP API...");
      const res = await sendOtp(values);  
      console.log("OTP Sent Successfully:", res.data);
      return;
    }

    // Step 2 → resetting password
    if (values.otp && values.newpassword && values.confirmpassword) {
      if (values.newpassword !== values.confirmpassword) {
        alert("Passwords do not match");
        return;
      }

      console.log("Reset Password API...");
      const res = await resetPassword(values);
      console.log("Password Reset Successfully:", res.data);

      alert("Password Reset Successful!");
      window.location.href = "/login";
    }

  } catch (error) {
    console.error("Forgot Password Error:", error);
    alert("Something went wrong");
  }
};

//handle registration
const handleRegister = async (values) => {
  console.log("API CALL → registration values:", values);

  try {
    // Send request to backend
    const res = await registerUser(values);

    console.log("Registration Successful:", res.data);

    alert("Account created successfully! Please login.");
    
    // Redirect to login page
    window.location.href = "/login";

  } catch (error) {
    console.error("Registration error:", error);

    if (error.response?.data?.message) {
      alert(error.response.data.message);
    } else {
      alert("Registration failed. Try again!");
    }
  }
};


  return (
    <>
     <Router>
      <Navbar />

      <Routes>
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/register" element={<Register onRegister={handleRegister} />} />
        <Route path="/forgot-password" element={<ForgotPassword onForgot={handleForgot} />}/>
        <Route path="/dashboard" element={<ProtectedRoute element={<Dashboard />} />}/>
          <Route path="/profile" element={<ProtectedRoute element={<Profile />} />}/>
        <Route path="/" element={<Home/>} />

        {/* other pages */}
      </Routes>
      <Footer /> 
    </Router>
    
       
    </>
  )
}

export default App
