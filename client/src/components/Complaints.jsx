import { Link } from "react-router-dom";
import NewGrievanceOrganisation from "./NewGrievanceOrganisation";
import { useAuth } from "../../context/AuthContext";
import { Info } from "lucide-react";

export default function Complaints() {
  const { isLoggedIn } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {!isLoggedIn && (
          <div className="bg-white border border-blue-200 rounded-xl p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
            <div className="flex items-start sm:items-center gap-3 text-sm text-gray-700">
              <Info size={18} className="text-blue-600 shrink-0 mt-0.5 sm:mt-0" />
              <span>
                Please sign in before submitting a grievance so your complaint can be
                linked to your citizen profile and tracked.
              </span>
            </div>
            <Link
              to="/login"
              className="shrink-0 inline-flex items-center justify-center px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition"
            >
              Sign in to Continue
            </Link>
          </div>
        )}

        <NewGrievanceOrganisation />
      </div>
    </div>
  );
}
