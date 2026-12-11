import { useState } from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Clients from "./pages/Clients";
import Quotes from "./pages/Quotes";
import GrievanceDetail from "./pages/GrievanceDetail";
import Billing from "./pages/Billing";
import Login from "./components/login";
import { X } from "lucide-react";

const Layout = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        <Sidebar />
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 w-64 h-full">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-3 right-3 p-1.5 rounded-md text-white/80 hover:text-white hover:bg-green-800 cursor-pointer"
              aria-label="Close sidebar"
            >
              <X size={18} />
            </button>
            <Sidebar onNavigate={() => setMobileMenuOpen(false)} />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <Header onOpenMenu={() => setMobileMenuOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/clients" />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/clients"
          element={
            <Layout>
              <Clients />
            </Layout>
          }
        />
        <Route
          path="/quotes"
          element={
            <Layout>
              <Quotes />
            </Layout>
          }
        />
        <Route
          path="/billing"
          element={
            <Layout>
              <Billing />
            </Layout>
          }
        />
        <Route
          path="/grievance/:grievanceCode"
          element={
            <Layout>
              <GrievanceDetail />
            </Layout>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
