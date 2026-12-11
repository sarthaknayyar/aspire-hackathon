import { useState, useEffect } from "react";
import SummaryCards from "../components/SummaryCards";
import ClientTable from "../components/ClientTable";

const Clients = () => {
  const [grievances, setGrievances] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGrievances = async () => {
      try {
        const response = await fetch(
          "https://aspire-hackathon.onrender.com/grievance/allGrievances",
          {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
          }
        );
        if (response.ok) {
          const data = await response.json();
          setGrievances(Array.isArray(data) ? data : []);
        } else {
          console.error("Error fetching grievances:", response.statusText);
        }
      } catch (error) {
        console.error("Network error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchGrievances();
  }, []);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-green-700 mb-1">
            Grievance Queue
          </p>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
            Citizen Grievances
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-gray-500">
          Select any row to inspect case details, update status, or analyze attached PDFs.
        </p>
      </div>

      <SummaryCards grievances={grievances} />
      <ClientTable grievances={grievances} loading={loading} />
    </div>
  );
};

export default Clients;
