import { useState, useEffect, useRef } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Menu, X, ChevronDown, LayoutDashboard, LogOut, ShieldCheck, User } from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isLoggedIn, logout } = useAuth();
  const [user, setUser] = useState(null);
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const ref = useRef(null);
  const closeTimer = useRef(null);

  useEffect(() => {
    function onDocClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    function onEsc(e) {
      if (e.key === "Escape") {
        setOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  function scheduleClose(ms = 150) {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(false), ms);
  }

  function cancelClose() {
    clearTimeout(closeTimer.current);
  }

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch(
          "https://aspire-hackathon.onrender.com/user/userInfo",
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        if (response.ok) {
          const data = await response.json();
          setUser(data);
        } else if (response.status === 401) {
          console.warn("Token expired. Logging out...");
          logout();
          navigate("/login");
        } else {
          console.error("Failed to fetch user data");
        }
      } catch (error) {
        console.error("Unexpected error:", error);
      }
    };

    if (isLoggedIn) {
      fetchUser();
    }
  }, [isLoggedIn, navigate, logout]);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "How It Works", path: "/how-it-works" },
    { name: "FAQs", path: "/faqs" },
    { name: "Submit Complaints", path: "/complaints" },
    { name: "Contact", path: "/contact" },
  ];

  const isActivePath = (path) => location.pathname === path;

  return (
    <header
      className="sticky top-0 z-40 text-white border-b border-white/20 shadow-sm"
      style={{ backgroundColor: "#83a2d4" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="w-8 h-8 rounded-md bg-blue-900 text-white flex items-center justify-center font-bold text-sm tracking-tight shadow-xs">
            J
          </div>
          <div className="leading-tight">
            <span className="text-lg font-bold tracking-tight text-white block">
              JansunwAI
            </span>
            <span className="text-[10px] uppercase tracking-widest text-blue-950/80 font-semibold hidden sm:block">
              Public Grievance Portal
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {navItems.map((item) => {
            const active = isActivePath(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors duration-150 ${
                  active
                    ? "bg-white text-blue-900 shadow-xs"
                    : "text-white/95 hover:bg-white/20 hover:text-white"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          {!isLoggedIn && (
            <a
              href="https://aspire-hackathon-admin.vercel.app/"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-medium border border-white/50 text-white hover:bg-white/15 transition-colors"
            >
              <ShieldCheck size={15} />
              Admin Login
            </a>
          )}

          {isLoggedIn ? (
            <div
              ref={ref}
              className="relative inline-block text-left"
              onFocus={() => {
                cancelClose();
                setOpen(true);
              }}
              onBlur={() => scheduleClose(0)}
            >
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                onMouseEnter={() => {
                  cancelClose();
                  setOpen(true);
                }}
                onMouseLeave={() => scheduleClose(150)}
                aria-expanded={open}
                className="inline-flex items-center gap-2 bg-white text-blue-900 px-3.5 py-1.5 rounded-full text-sm font-semibold hover:bg-blue-50 transition-colors cursor-pointer shadow-xs"
              >
                <User size={15} className="text-blue-700" />
                <span className="max-w-[160px] truncate">
                  {user ? user.email : "Account"}
                </span>
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-150 ${open ? "rotate-180" : ""}`}
                />
              </button>

              {open && (
                <div
                  onMouseEnter={cancelClose}
                  onMouseLeave={() => scheduleClose(150)}
                  className="absolute right-0 mt-2 w-52 bg-white border border-gray-200 rounded-lg shadow-lg py-1.5 z-50 text-gray-800"
                >
                  {user?.name && (
                    <div className="px-3.5 py-2 border-b border-gray-100">
                      <p className="text-xs font-semibold text-gray-900 truncate">{user.name}</p>
                      <p className="text-[11px] text-gray-500 truncate">{user.email}</p>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      navigate("/homepage");
                    }}
                    className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-900 w-full text-left cursor-pointer transition-colors"
                  >
                    <LayoutDashboard size={15} />
                    Dashboard
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      logout();
                      navigate("/");
                    }}
                    className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-red-600 hover:bg-red-50 w-full text-left cursor-pointer transition-colors"
                  >
                    <LogOut size={15} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="bg-white text-blue-900 px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-blue-50 transition-colors cursor-pointer shadow-xs"
            >
              User Login
            </button>
          )}
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2 rounded-md text-white hover:bg-white/20 transition-colors cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div
          className="lg:hidden border-t border-white/20 px-4 py-3 space-y-1"
          style={{ backgroundColor: "#83a2d4" }}
        >
          {navItems.map((item) => {
            const active = isActivePath(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`block px-3.5 py-2 rounded-md text-sm font-medium ${
                  active
                    ? "bg-white text-blue-900"
                    : "text-white hover:bg-white/15"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
          <div className="pt-2 mt-2 border-t border-white/20 flex flex-col gap-2">
            {!isLoggedIn ? (
              <>
                <button
                  type="button"
                  onClick={() => navigate("/login")}
                  className="w-full bg-white text-blue-900 px-4 py-2 rounded-md text-sm font-semibold text-center cursor-pointer"
                >
                  User Login
                </button>
                <a
                  href="https://aspire-hackathon-admin.vercel.app/"
                  className="w-full border border-white/60 text-white px-4 py-2 rounded-md text-sm font-medium text-center"
                >
                  Admin Login
                </a>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => navigate("/homepage")}
                  className="w-full bg-white text-blue-900 px-4 py-2 rounded-md text-sm font-semibold text-center cursor-pointer"
                >
                  Dashboard
                </button>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    navigate("/");
                  }}
                  className="w-full bg-red-600 text-white px-4 py-2 rounded-md text-sm font-semibold text-center cursor-pointer"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
