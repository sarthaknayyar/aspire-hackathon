import { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import {
  Bot,
  LayoutDashboard,
  FilePlus2,
  Search,
  UserCheck,
  UserPen,
  KeyRound,
  LogOut,
} from "lucide-react";
import Footer from "../components/Footer";
import HomeHeader from "../components/HomeHeader";
import Home from "../components/Home";
import Complaints from "../components/Complaints";
import Status from "../components/Status";
import Contact from "../components/Contact";
import NewGrievanceOrganisation from "../components/NewGrievanceOrganisation";
import ProfilePage from "../components/ProfilePage";
import SignUp from "../components/SignUp";
import GrievanceForm from "../components/GrievanceForm";
import LoginForm from "../components/login";
import FAQPage from "../components/FAQPage";
import ChangePassword from "../components/ChangePassword";
import AccountDetails from "../components/AccountDetails";
import Chatbot from "../components/Chatbot";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useAuth } from "../../context/AuthContext";

const navItems = [
  { id: "home", text: "Appeal Dashboard", icon: LayoutDashboard },
  { id: "chatbot", text: "AI Assistant", icon: Bot },
  { id: "newGrievanceOrganisation", text: "Lodge Public Grievance", icon: FilePlus2 },
  { id: "status", text: "Check Status", icon: Search },
  { id: "accountDetails", text: "Account Activity", icon: UserCheck },
  { id: "profile", text: "Edit Profile", icon: UserPen },
  { id: "changePassword", text: "Change Password", icon: KeyRound },
];

function Sidebar({ activePage, setActivePage, onItemSelect }) {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleSelect = (id) => {
    setActivePage(id);
    if (onItemSelect) onItemSelect();
  };

  return (
    <div className="h-full flex flex-col justify-between p-4 bg-gradient-to-b from-blue-900 to-blue-600 text-white">
      <div className="space-y-1.5">
        <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-widest text-blue-200">
          Navigation
        </p>
        <ul className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer text-left ${
                    isActive
                      ? "bg-white text-blue-900 font-semibold shadow-xs"
                      : "text-white/90 hover:bg-white/15 hover:text-white"
                  }`}
                >
                  <Icon
                    size={17}
                    className={isActive ? "text-blue-700 shrink-0" : "text-blue-200 shrink-0"}
                  />
                  <span className="truncate">{item.text}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="pt-4 mt-6 border-t border-white/15">
        <button
          type="button"
          onClick={() => {
            logout();
            navigate("/");
          }}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-semibold bg-red-600 hover:bg-red-700 text-white transition-colors cursor-pointer"
        >
          <LogOut size={17} />
          <span>Sign out</span>
        </button>
      </div>
    </div>
  );
}

function HomePage() {
  useEffect(() => {
    const showToast = localStorage.getItem("showLoginToast");

    if (showToast === "true") {
      toast.success("Welcome back!", { position: "top-center", autoClose: 3000 });
      setTimeout(() => {
        localStorage.removeItem("showLoginToast");
      }, 3000);
    }
  }, []);

  const { isLoggedIn } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activePage, setActivePage] = useState("home");
  const isAuthenticated = isLoggedIn;
  const navigate = useNavigate();

  const activeLabel =
    navItems.find((item) => item.id === activePage)?.text || "Dashboard";

  const renderContent = () => {
    if (!isAuthenticated) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
          <div className="bg-white border border-gray-200 rounded-xl p-8 max-w-md w-full shadow-xs">
            <h2 className="text-xl font-bold text-gray-800">Sign in required</h2>
            <p className="text-sm text-gray-500 mt-2">
              Please log in to view your citizen dashboard and manage grievances.
            </p>
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="mt-5 w-full bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition cursor-pointer"
            >
              Go to Login
            </button>
          </div>
        </div>
      );
    }

    switch (activePage) {
      case "home":
        return <Home />;
      case "Submit":
        return <Complaints />;
      case "status":
        return <Status />;
      case "contact":
        return <Contact />;
      case "newGrievanceOrganisation":
        return <NewGrievanceOrganisation />;
      case "profile":
        return <ProfilePage setActivePage={setActivePage} />;
      case "signUp":
        return <SignUp />;
      case "grievanceForm":
        return <GrievanceForm />;
      case "login":
        return <LoginForm />;
      case "faq":
        return <FAQPage />;
      case "changePassword":
        return <ChangePassword />;
      case "accountDetails":
        return <AccountDetails />;
      case "chatbot":
        return <Chatbot />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <ToastContainer autoClose={3000} position="top-center" />
      <HomeHeader />

      {/* Mobile Menu Bar */}
      {isAuthenticated && (
        <div className="lg:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-gray-200">
          <span className="text-sm font-semibold text-gray-800">{activeLabel}</span>
          <button
            type="button"
            onClick={() => setIsSidebarOpen(true)}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50 cursor-pointer"
            aria-label="Open menu"
          >
            <FiMenu size={18} />
            Menu
          </button>
        </div>
      )}

      {isAuthenticated ? (
        <div className="flex flex-col lg:flex-row flex-grow">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0 border-r border-blue-900/20">
            <Sidebar activePage={activePage} setActivePage={setActivePage} />
          </aside>

          {/* Mobile Sidebar */}
          {isSidebarOpen && (
            <div className="fixed inset-0 bg-black/50 z-50 flex lg:hidden">
              <div className="w-72 bg-blue-900 h-full shadow-xl flex flex-col">
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/15 text-white">
                  <span className="text-sm font-bold tracking-tight">Menu</span>
                  <button
                    type="button"
                    onClick={() => setIsSidebarOpen(false)}
                    className="p-1.5 rounded-md hover:bg-white/15 cursor-pointer"
                    aria-label="Close menu"
                  >
                    <FiX size={20} />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto">
                  <Sidebar
                    activePage={activePage}
                    setActivePage={setActivePage}
                    onItemSelect={() => setIsSidebarOpen(false)}
                  />
                </div>
              </div>
              <div className="flex-grow" onClick={() => setIsSidebarOpen(false)} />
            </div>
          )}

          <main className="flex-grow min-w-0 p-4 sm:p-6 lg:p-8">{renderContent()}</main>
        </div>
      ) : (
        <div className="flex-grow p-4">{renderContent()}</div>
      )}

      <Footer />
    </div>
  );
}

export default HomePage;
