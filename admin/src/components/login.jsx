import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, Building2, Eye, EyeOff, ArrowRight } from "lucide-react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [department, setDepartment] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password || !department) {
      setError("Please fill in all fields.");
      return;
    }

    navigate("/clients");
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen bg-gray-100 bg-cover bg-center relative px-4 py-10"
      style={{
        backgroundImage: "url('/assets/admin-login-bg.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-gray-900/50" />

      <div className="relative z-10 bg-white border border-gray-200 p-7 sm:p-8 rounded-xl shadow-xl w-full max-w-md">
        <div className="mb-6 pb-4 border-b border-gray-200">
          <p className="text-xs font-semibold uppercase tracking-widest text-green-700 mb-1">
            जनसुनवाई - समाधान
          </p>
          <h2 className="text-2xl font-bold text-gray-800 tracking-tight">
            Admin Login
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Sign in with your department credentials to review grievances.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
              Email
            </label>
            <div className="flex items-center gap-2.5 border border-gray-300 rounded-lg px-3 py-2.5 bg-gray-50 focus-within:bg-white focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 transition">
              <Mail size={16} className="text-gray-400 shrink-0" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="officer@gov.in"
                className="w-full bg-transparent outline-none text-sm text-gray-800"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
              Password
            </label>
            <div className="flex items-center gap-2.5 border border-gray-300 rounded-lg px-3 py-2.5 bg-gray-50 focus-within:bg-white focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 transition">
              <Lock size={16} className="text-gray-400 shrink-0" />
              <input
                type={showPassword ? "text" : "password"}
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

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
              Select Department
            </label>
            <div className="flex items-center gap-2.5 border border-gray-300 rounded-lg px-3 py-2.5 bg-gray-50 focus-within:bg-white focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 transition">
              <Building2 size={16} className="text-gray-400 shrink-0" />
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full bg-transparent outline-none text-sm text-gray-800"
                required
              >
                <option value="">Choose your department</option>
                <option value="financial_services">
                  Financial Services (Banking Division)
                </option>
                <option value="labour_employment">Labour and Employment</option>
                <option value="income_tax">
                  Central Board of Direct Taxes (Income Tax)
                </option>
                <option value="posts">Posts</option>
                <option value="telecommunications">Telecommunications</option>
                <option value="personnel_training">Personnel and Training</option>
                <option value="housing_urban">Housing and Urban Affairs</option>
                <option value="health_welfare">Health &amp; Family Welfare</option>
              </select>
            </div>
          </div>

          {error && (
            <div className="rounded-lg bg-red-50 border border-red-200 px-3.5 py-2 text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 text-white text-sm font-semibold py-2.5 cursor-pointer rounded-lg shadow-xs hover:bg-blue-700 transition"
          >
            Login
            <ArrowRight size={16} />
          </button>
        </form>

        <p className="text-gray-500 text-xs text-center mt-5">
          By logging in, you agree to our{" "}
          <a href="#" className="text-blue-600 hover:underline">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="#" className="text-blue-600 hover:underline">
            Privacy Policy
          </a>
          .
        </p>
      </div>
    </div>
  );
};

export default Login;
