import "./App.css";
import LandingPage from "./pages/LandingPage";
import HomePage from "./pages/HomePage";
import { Routes, Route, useLocation } from "react-router-dom";
import LoginForm from "./components/login";
import SignupForm from "./components/SignUp";
import Navbar from "./components/Navbar";
import GrievanceForm from "./components/GrievanceForm";
import Home from "./components/Home";
import FAQPage from "./components/FAQPage";
import Complaints from "./components/Complaints";
import Contact from "./components/Contact";
import Status from "./components/Status";
import Features from "./components/Features";
import Services from "./components/Services";
import Footer from "./components/Footer";
import Header from "./components/Header";
import { AuthProvider } from "../context/AuthContext";
import AutoLogoutWrapper from "./components/AutoLogoutWrapper";

function HowItWorksPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Features />
      <Services />
      <Footer />
    </div>
  );
}

function AppContent() {
  const location = useLocation();
  const showNavbar = ["/", "/complaints", "/faqs", "/contact", "/how-it-works", "/status"].includes(
    location.pathname
  );

  return (
    <div className="min-h-screen flex flex-col">
      <AutoLogoutWrapper />
      {showNavbar ? <Navbar /> : <Header />}
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/homepage" element={<HomePage />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/signup" element={<SignupForm />} />
          <Route path="/navbar" element={<Navbar />} />
          <Route path="/grievance-form/:department" element={<GrievanceForm />} />
          <Route path="/faqs" element={<FAQPage />} />
          <Route path="/complaints" element={<Complaints />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/status" element={<Status />} />
          <Route path="/homepage/complaints" element={<Complaints />} />
          <Route path="/homepage/contact" element={<Contact />} />
          <Route path="/homepage/status" element={<Home />} />
        </Routes>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
