import { Link, useLocation } from "react-router-dom";
import { Home as HomeIcon, Phone, ArrowLeft } from "lucide-react";

const Header = () => {
  const location = useLocation();

  const navLinks = [
    { name: "Dashboard", path: "/homepage", icon: HomeIcon },
    { name: "Contact Us", path: "/homepage/contact", icon: Phone },
  ];

  return (
    <header
      className="sticky top-0 z-40 text-white border-b border-white/20 shadow-sm"
      style={{ backgroundColor: "#83a2d4" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-md bg-blue-900 text-white flex items-center justify-center font-bold text-sm">
            J
          </div>
          <span className="text-lg font-bold tracking-tight text-white">
            JansunwAI
          </span>
        </Link>

        {/* Navigation Menu */}
        <nav className="flex items-center gap-1.5" aria-label="Secondary navigation">
          <Link
            to="/"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium text-white/90 hover:bg-white/20 transition-colors"
          >
            <ArrowLeft size={14} />
            Portal Home
          </Link>
          {navLinks.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  active
                    ? "bg-white text-blue-900 shadow-xs"
                    : "text-white/95 hover:bg-white/20"
                }`}
              >
                <Icon size={14} />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

export default Header;
