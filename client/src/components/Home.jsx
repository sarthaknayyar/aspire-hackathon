import { useState, useEffect } from "react";
import { FileText, Clock, CheckCircle2, Search, X } from "lucide-react";

export default function Home() {
  const [grievances, setGrievances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedGrievance, setSelectedGrievance] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const entriesPerPage = 5;

  useEffect(() => {
    const fetchGrievances = async () => {
      try {
        const response = await fetch("https://aspire-hackathon.onrender.com/grievance", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          credentials: "include",
        });
        if (response.status === 200) {
          const data = await response.json();
          setGrievances(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        console.error("Failed to fetch grievances:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchGrievances();
  }, []);

  const isClosed = (g) =>
    g.currentStatus === "Resolution Provided" || g.currentStatus === "Rejected";

  const totalGrievances = grievances.length;
  const pendingGrievances = grievances.filter((g) => !isClosed(g)).length;
  const closedGrievances = totalGrievances - pendingGrievances;

  const filteredGrievances = grievances.filter((g) => {
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "pending" && !isClosed(g)) ||
      (statusFilter === "closed" && isClosed(g));

    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      (g.grievanceCode || "").toLowerCase().includes(q) ||
      (g.description || "").toLowerCase().includes(q) ||
      (g.department || "").toLowerCase().includes(q);

    return matchesStatus && matchesQuery;
  });

  const totalPages = Math.max(1, Math.ceil(filteredGrievances.length / entriesPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const indexOfLastEntry = safePage * entriesPerPage;
  const indexOfFirstEntry = indexOfLastEntry - entriesPerPage;
  const currentEntries = filteredGrievances.slice(indexOfFirstEntry, indexOfLastEntry);

  const nextPage = () => {
    if (safePage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const prevPage = () => {
    if (safePage > 1) setCurrentPage((prev) => prev - 1);
  };

  const cardData = [
    {
      key: "total",
      title: "Total Grievances Registered",
      value: totalGrievances,
      icon: FileText,
      topBorder: "border-t-indigo-600",
      iconBg: "bg-indigo-50 text-indigo-600",
    },
    {
      key: "pending",
      title: "Grievances Pending",
      value: pendingGrievances,
      icon: Clock,
      topBorder: "border-t-green-600",
      iconBg: "bg-green-50 text-green-600",
    },
    {
      key: "closed",
      title: "Grievances Closed",
      value: closedGrievances,
      icon: CheckCircle2,
      topBorder: "border-t-red-600",
      iconBg: "bg-red-50 text-red-600",
    },
  ];

  const getStatusBadgeClass = (status) => {
    if (status === "Resolution Provided") {
      return "bg-green-50 text-green-700 border-green-200";
    }
    if (status === "Rejected") {
      return "bg-red-50 text-red-700 border-red-200";
    }
    return "bg-indigo-50 text-indigo-700 border-indigo-200";
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {cardData.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.key}
              className={`bg-white border border-gray-200 border-t-4 ${card.topBorder} rounded-xl p-5 shadow-xs flex items-center justify-between`}
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  {card.title}
                </p>
                <p className="mt-1.5 text-3xl font-extrabold text-gray-900 tabular-nums">
                  {card.value}
                </p>
              </div>
              <div
                className={`w-11 h-11 rounded-lg flex items-center justify-center ${card.iconBg}`}
              >
                <Icon size={20} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Grievances Table */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <div className="p-5 border-b border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-gray-800">List of Grievances</h2>
            <p className="text-xs text-gray-500">
              Click any row to read the full grievance description.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search code or text..."
                className="pl-8 pr-3 py-1.5 text-sm border border-gray-300 rounded-lg bg-gray-50 focus:bg-white focus:border-blue-500 outline-none"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg bg-gray-50 focus:bg-white focus:border-blue-500 outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="closed">Closed</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-800 text-white text-xs uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3 font-semibold">Sn.</th>
                <th className="px-4 py-3 font-semibold">Registration No.</th>
                <th className="px-4 py-3 font-semibold">Received Date</th>
                <th className="px-4 py-3 font-semibold">Description</th>
                <th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-sm">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-gray-500">
                    Loading grievances...
                  </td>
                </tr>
              ) : currentEntries.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-gray-500">
                    No grievances found.
                  </td>
                </tr>
              ) : (
                currentEntries.map((grievance, index) => (
                  <tr
                    key={grievance._id || grievance.id || index}
                    onClick={() => setSelectedGrievance(grievance)}
                    className={`${
                      index % 2 === 0 ? "bg-white" : "bg-gray-50/60"
                    } hover:bg-blue-50/60 transition-colors cursor-pointer`}
                  >
                    <td className="px-4 py-3.5 text-gray-500 tabular-nums">
                      {indexOfFirstEntry + index + 1}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs font-semibold text-gray-800">
                      {grievance.grievanceCode}
                    </td>
                    <td className="px-4 py-3.5 text-gray-600 tabular-nums whitespace-nowrap">
                      {grievance.createdAt
                        ? new Date(grievance.createdAt).toISOString().split("T")[0]
                        : "—"}
                    </td>
                    <td className="px-4 py-3.5 text-gray-700 max-w-xs truncate">
                      {grievance.description}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getStatusBadgeClass(
                          grievance.currentStatus
                        )}`}
                      >
                        {grievance.currentStatus}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-5 py-3.5 border-t border-gray-200 bg-gray-50/60 flex justify-between items-center text-sm">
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
            Previous
          </button>
          <p className="text-xs sm:text-sm text-gray-600 tabular-nums">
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

      {/* Detail Drawer / Modal */}
      {selectedGrievance && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setSelectedGrievance(null)}
        >
          <div
            className="bg-white border border-gray-200 rounded-xl shadow-xl max-w-lg w-full p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-gray-200">
              <div>
                <p className="font-mono text-xs font-semibold text-blue-600">
                  {selectedGrievance.grievanceCode}
                </p>
                <h3 className="text-lg font-bold text-gray-800 mt-0.5">
                  {selectedGrievance.department || "Grievance Details"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedGrievance(null)}
                className="p-1.5 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 cursor-pointer"
                aria-label="Close details"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-500">Status</span>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getStatusBadgeClass(
                    selectedGrievance.currentStatus
                  )}`}
                >
                  {selectedGrievance.currentStatus}
                </span>
              </div>
              {selectedGrievance.createdAt && (
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Submitted On</span>
                  <span className="text-gray-800 tabular-nums">
                    {new Date(selectedGrievance.createdAt).toLocaleString()}
                  </span>
                </div>
              )}
              <div>
                <p className="text-gray-500 mb-1">Description</p>
                <p className="text-gray-800 bg-gray-50 border border-gray-200 rounded-lg p-3 leading-relaxed">
                  {selectedGrievance.description}
                </p>
              </div>
              {selectedGrievance.remarks && (
                <div>
                  <p className="text-gray-500 mb-1">Remarks</p>
                  <p className="text-gray-700 bg-gray-50 border border-gray-200 rounded-lg p-3">
                    {selectedGrievance.remarks}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
