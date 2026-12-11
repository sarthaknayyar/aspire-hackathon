import { useState, useCallback } from "react";
import jsPDF from "jspdf";
import "jspdf-autotable";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import FilterTabs from "./FilterTabs";
import { Download } from "lucide-react";

const statusBadge = (status) => {
  switch (status) {
    case "Resolution Provided":
      return "bg-green-100 text-green-700 border-green-200";
    case "Under Review":
      return "bg-yellow-100 text-yellow-700 border-yellow-200";
    case "Investigation":
      return "bg-blue-100 text-blue-700 border-blue-200";
    case "Rejected":
      return "bg-red-100 text-red-700 border-red-200";
    default:
      return "bg-gray-100 text-gray-700 border-gray-200";
  }
};

const ClientTable = ({ grievances = [], loading = false }) => {
  const navigate = useNavigate();
  const [loadingGrievance, setLoadingGrievance] = useState(null);
  const [filteredGrievances, setFilteredGrievances] = useState(grievances);
  const [currentPage, setCurrentPage] = useState(1);
  const entriesPerPage = 5;

  const resetPage = useCallback(() => {
    setCurrentPage(1);
  }, []);

  const fetchAISolution = async (description) => {
    try {
      const response = await axios({
        url: "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=AIzaSyCHK_9m7dwti-kYYWmr-ciR-Kp9_QTgvOc",
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        data: {
          contents: [
            {
              parts: [
                {
                  text: `Analyze the problem and provide a detailed solution with highlighted points regarding how to solve the problem from the perspective of a Government officer: ${description}`,
                },
              ],
            },
          ],
        },
      });
      return (
        response.data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "Error generating AI solution"
      );
    } catch (error) {
      console.error("Error fetching AI solution:", error);
      return "Error generating AI solution";
    }
  };

  const generatePDF = async (grievance) => {
    setLoadingGrievance(grievance.grievanceCode);
    try {
      const aiSolution = await fetchAISolution(grievance.description);

      const doc = new jsPDF();
      doc.setFontSize(16);
      doc.text("Grievance Report", 14, 20);

      const tableColumn = ["Field", "Value"];
      const tableRows = [
        ["Grievance Code", grievance.grievanceCode],
        ["Complainant Name", grievance.complainantName],
        ["Description", grievance.description || "No description available"],
        [
          "Date of Receipt",
          grievance.createdAt
            ? new Date(grievance.createdAt).toISOString().split("T")[0]
            : "N/A",
        ],
        ["Complainant Email", grievance.complainantEmail],
        ["AI Resolved", grievance.aiResolved ? "Yes" : "No"],
        ["Current Status", grievance.currentStatus],
        ["AI Proposed Solution", aiSolution],
      ];
      doc.autoTable({ startY: 30, head: [tableColumn], body: tableRows });
      doc.save(`Grievance_${grievance.grievanceCode}.pdf`);
    } finally {
      setLoadingGrievance(null);
    }
  };

  const totalPages = Math.max(
    1,
    Math.ceil(filteredGrievances.length / entriesPerPage)
  );
  const safePage = Math.min(currentPage, totalPages);
  const indexOfLastItem = safePage * entriesPerPage;
  const indexOfFirstItem = indexOfLastItem - entriesPerPage;
  const currentGrievances = filteredGrievances.slice(
    indexOfFirstItem,
    indexOfLastItem
  );

  const nextPage = () => {
    if (safePage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const prevPage = () => {
    if (safePage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
      <FilterTabs
        grievances={grievances}
        setFilteredGrievances={setFilteredGrievances}
        onFilterChange={resetPage}
      />

      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse text-left">
          <thead className="bg-gray-800 text-white text-xs uppercase tracking-wider">
            <tr>
              {[
                "Grievance Code",
                "Complainant",
                "Description",
                "Date of Receipt",
                "Email",
                "AI Resolved",
                "Status",
                "Report",
              ].map((header) => (
                <th key={header} className="py-3 px-4 font-semibold whitespace-nowrap">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 text-sm">
            {loading ? (
              <tr>
                <td colSpan={8} className="text-center py-10 text-gray-500">
                  Loading grievances...
                </td>
              </tr>
            ) : currentGrievances.length > 0 ? (
              currentGrievances.map((client, index) => (
                <tr
                  key={client._id || client.grievanceCode || index}
                  className={`hover:bg-gray-100/80 transition-colors cursor-pointer ${
                    index % 2 === 0 ? "bg-white" : "bg-gray-50/70"
                  }`}
                  onClick={() => navigate(`/grievance/${client.grievanceCode}`)}
                >
                  <td className="py-3.5 px-4 font-mono text-xs font-semibold text-gray-800 whitespace-nowrap">
                    {client.grievanceCode}
                  </td>
                  <td className="py-3.5 px-4 font-medium text-gray-900 whitespace-nowrap">
                    {client.complainantName}
                  </td>
                  <td className="py-3.5 px-4 text-gray-600 max-w-xs truncate">
                    {client.description || "—"}
                  </td>
                  <td className="py-3.5 px-4 text-gray-600 tabular-nums whitespace-nowrap">
                    {client.createdAt
                      ? new Date(client.createdAt).toISOString().split("T")[0]
                      : "—"}
                  </td>
                  <td className="py-3.5 px-4 text-gray-600 whitespace-nowrap">
                    {client.complainantEmail}
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <input
                      type="checkbox"
                      checked={!!client.aiResolved}
                      readOnly
                      className="w-4 h-4 accent-green-600 cursor-default"
                    />
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${statusBadge(
                        client.currentStatus
                      )}`}
                    >
                      {client.currentStatus}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <button
                      type="button"
                      className="inline-flex items-center gap-1.5 bg-green-600 hover:bg-green-700 text-white text-xs font-semibold px-3 py-1.5 rounded-md transition-colors cursor-pointer disabled:opacity-60"
                      onClick={(e) => {
                        e.stopPropagation();
                        generatePDF(client);
                      }}
                      disabled={loadingGrievance === client.grievanceCode}
                    >
                      <Download size={13} />
                      {loadingGrievance === client.grievanceCode
                        ? "Generating..."
                        : "Download"}
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="text-center py-10 text-gray-500">
                  No grievances found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      <div className="px-4 py-3.5 border-t border-gray-200 bg-gray-50/70 flex justify-between items-center text-sm">
        <button
          type="button"
          onClick={prevPage}
          disabled={safePage === 1}
          className={`px-3.5 py-1.5 rounded-md font-medium transition-colors ${
            safePage === 1
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-blue-500 hover:bg-blue-600 text-white cursor-pointer"
          }`}
        >
          Prev
        </button>
        <p className="text-xs sm:text-sm text-gray-700 tabular-nums">
          Page <strong>{safePage}</strong> of <strong>{totalPages}</strong>
        </p>
        <button
          type="button"
          onClick={nextPage}
          disabled={safePage >= totalPages}
          className={`px-3.5 py-1.5 rounded-md font-medium transition-colors ${
            safePage >= totalPages
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-blue-500 hover:bg-blue-600 text-white cursor-pointer"
          }`}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default ClientTable;
