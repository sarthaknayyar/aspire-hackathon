import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useAuth } from "../../context/AuthContext";
import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";

export default function LoginForm() {
  const { setIsLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleLogin(e) {
    if (e) e.preventDefault();
    setStatus(null);
    setLoading(true);
    try {
      const response = await fetch("https://aspire-hackathon.onrender.com/user/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
        credentials: "include",
      });

      let data = null;
      const contentType = response.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        data = await response.json();
      }

      if (response.ok) {
        const token = data?.token || "";
        const user = data?.user || {};

        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));
        setIsLoggedIn(true);

        toast.success(data?.message || "Login successful");
        navigate("/");
      } else {
        const msg =
          data && data.message ? data.message : `Login failed (${response.status})`;
        setStatus(msg);
        toast.error(msg);
      }
    } catch (err) {
      console.error("Login error:", err);
      const msg = "Network error — please check your connection";
      setStatus(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 bg-cover bg-center relative px-4 py-12"
      style={{ backgroundImage: "url('/images/login-bg.jpg')" }}
    >
      <div className="absolute inset-0 bg-blue-950/45" />
      <ToastContainer />

      <div className="relative z-10 w-full max-w-md bg-white border border-gray-200 rounded-xl shadow-xl p-7 sm:p-8">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-700 mb-1">
            Citizen Access
          </p>
          <h2 className="text-2xl font-bold text-gray-800 tracking-tight">
            User Login
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Sign in to lodge grievances and monitor your submissions.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5"
            >
              Email / Mobile No
            </label>
            <div className="flex items-center gap-2.5 border border-gray-300 rounded-lg px-3 py-2.5 bg-gray-50 focus-within:bg-white focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-indigo-400/30 transition">
              <Mail size={16} className="text-gray-400 shrink-0" />
              <input
                type="text"
                id="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-transparent outline-none text-sm text-gray-800"
                required
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5"
            >
              Password
            </label>
            <div className="flex items-center gap-2.5 border border-gray-300 rounded-lg px-3 py-2.5 bg-gray-50 focus-within:bg-white focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-indigo-400/30 transition">
              <Lock size={16} className="text-gray-400 shrink-0" />
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full bg-transparent outline-none text-sm text-gray-800"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                className="text-gray-400 hover:text-gray-600 cursor-pointer"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {status && (
            <div className="rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-red-700">
              {status}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-semibold shadow-sm transition-all cursor-pointer ${
              loading
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-gradient-to-r from-[#ffb703] to-[#fb8500] text-white hover:brightness-105"
            }`}
          >
            {loading ? "Signing in..." : "Login"}
            {!loading && <ArrowRight size={16} />}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-600">
          <div className="flex items-center gap-3">
            <Link to="/contact" className="hover:text-indigo-700 transition">
              Need help?
            </Link>
          </div>
          <Link
            to="/signup"
            className="font-semibold text-blue-700 hover:text-indigo-700 transition"
          >
            Create an account →
          </Link>
        </div>
      </div>
    </div>
  );
}
