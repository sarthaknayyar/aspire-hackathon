import { Link, useLocation, useNavigate } from "react-router-dom";
import { Home, BarChart3, LogOut, Shield } from "lucide-react";

const Sidebar = ({ onNavigate }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    {
      name: "My Clients",
      path: "/clients",
      icon: Home,
      isActive: (pathname) =>
        pathname === "/" ||
        pathname.startsWith("/clients") ||
        pathname.startsWith("/grievance"),
    },
    {
      name: "Insights",
      path: "/quotes",
      icon: BarChart3,
      isActive: (pathname) => pathname.startsWith("/quotes"),
    },
  ];

  return (
    <div className="w-64 h-full bg-gradient-to-b from-green-900 to-green-700 text-white flex flex-col border-r border-green-800">
      {/* Brand Header */}
      <div className="px-5 py-5 border-b border-green-600/70 flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
          <Shield size={18} className="text-white" />
        </div>
        <div className="min-w-0">
          <h1 className="text-base font-bold tracking-tight text-white truncate">
            जनसुनवाई - समाधान
          </h1>
          <p className="text-[11px] text-green-200 uppercase tracking-wider font-medium">
            Officer Console
          </p>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 p-3.5 space-y-1" aria-label="Admin sidebar">
        <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-green-200/80">
          Workspace
        </p>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = item.isActive(location.pathname);
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={onNavigate}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                active
                  ? "bg-white text-green-900 font-semibold shadow-xs"
                  : "text-green-50 hover:bg-green-800/80 hover:text-white"
              }`}
            >
              <Icon
                size={18}
                className={active ? "text-green-700 shrink-0" : "text-green-200 shrink-0"}
              />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Logout Button */}
      <div className="p-3.5 border-t border-green-600/70">
        <button
          type="button"
          onClick={() => {
            if (onNavigate) onNavigate();
            navigate("/login");
          }}
          className="w-full flex items-center justify-center gap-2 cursor-pointer py-2.5 px-4 bg-red-600 hover:bg-red-700 rounded-lg text-sm text-white font-semibold transition-colors"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
