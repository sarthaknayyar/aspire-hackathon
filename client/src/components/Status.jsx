import { useState } from "react";
import { Search, ArrowLeft } from "lucide-react";

export default function Status() {
  const [grievanceCode, setGrievanceCode] = useState("");
  const [grievance, setGrievance] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await fetch(
        `https://aspire-hackathon.onrender.com/grievance/grievanceCode/${grievanceCode.trim()}`
      );

      if (!response.ok) {
        throw new Error("Grievance not found");
      }

      const data = await response.json();
      setGrievance(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 p-4 sm:p-6">
      <div className="max-w-lg w-full bg-white border border-blue-200/80 shadow-sm rounded-xl p-6 sm:p-8">
        <div className="mb-6 pb-4 border-b border-gray-200">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-700 mb-1">
            Real-Time Lookup
          </p>
          <h2 className="text-2xl font-bold text-gray-800 tracking-tight">
            Track Your Grievance
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Enter your grievance registration code to inspect the latest status.
          </p>
        </div>

        {!grievance ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                Grievance Code
              </label>
              <div className="flex items-center gap-2.5 border border-gray-300 rounded-lg px-3.5 py-2.5 bg-gray-50 focus-within:bg-white focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 transition">
                <Search size={16} className="text-gray-400 shrink-0" />
                <input
                  type="text"
                  value={grievanceCode}
                  onChange={(e) => setGrievanceCode(e.target.value)}
                  placeholder="e.g. GRV-123456"
                  className="w-full bg-transparent outline-none text-sm font-mono text-gray-800"
                  required
                />
              </div>
            </div>

            {error && (
              <div className="rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-red-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-[#ffb703] to-[#fb8500] text-white py-2.5 rounded-lg text-sm font-semibold shadow-xs hover:brightness-105 transition cursor-pointer disabled:opacity-60"
            >
              {loading ? "Checking..." : "Check Status"}
            </button>
          </form>
        ) : (
          <div className="space-y-5">
            <div className="rounded-lg border border-gray-200 bg-gray-50/70 divide-y divide-gray-200 text-sm">
              <div className="px-4 py-3 flex items-center justify-between gap-4">
                <span className="text-gray-500">Status</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                  {grievance.currentStatus}
                </span>
              </div>
              <div className="px-4 py-3 flex items-center justify-between gap-4">
                <span className="text-gray-500">Name</span>
                <span className="font-medium text-gray-800 text-right">
                  {grievance.complainantName}
                </span>
              </div>
              <div className="px-4 py-3 flex items-center justify-between gap-4">
                <span className="text-gray-500">Email</span>
                <span className="text-gray-800 text-right break-all">
                  {grievance.complainantEmail}
                </span>
              </div>
              <div className="px-4 py-3 flex items-center justify-between gap-4">
                <span className="text-gray-500">Department</span>
                <span className="font-medium text-gray-800 text-right">
                  {grievance.department}
                </span>
              </div>
              <div className="px-4 py-3 space-y-1">
                <span className="text-gray-500 block">Description</span>
                <p className="text-gray-800 leading-relaxed">{grievance.description}</p>
              </div>
              <div className="px-4 py-3 flex items-center justify-between gap-4 text-xs">
                <span className="text-gray-500">Created At</span>
                <span className="text-gray-700 tabular-nums">
                  {new Date(grievance.createdAt).toLocaleString()}
                </span>
              </div>
              <div className="px-4 py-3 flex items-center justify-between gap-4 text-xs">
                <span className="text-gray-500">Last Updated</span>
                <span className="text-gray-700 tabular-nums">
                  {new Date(grievance.updatedAt).toLocaleString()}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setGrievance(null)}
              className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#ffb703] to-[#fb8500] text-white py-2.5 rounded-lg text-sm font-semibold shadow-xs hover:brightness-105 transition cursor-pointer"
            >
              <ArrowLeft size={15} />
              Track Another Grievance
            </button>
          </div>
        )}

        <p className="text-xs text-gray-500 mt-5 text-center">
          By using this service, you agree to our{" "}
          <a href="#" className="text-blue-600 underline">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="#" className="text-blue-600 underline">
            Privacy Policy
          </a>
          .
        </p>
      </div>
    </div>
  );
}
