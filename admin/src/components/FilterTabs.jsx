import { useState, useEffect } from "react";
import { Search } from "lucide-react";

const tabs = [
  "All",
  "Resolution Provided",
  "Under Review",
  "Investigation",
  "Complaint Filed",
];

const FilterTabs = ({ grievances = [], setFilteredGrievances, onFilterChange }) => {
  const [selectedTab, setSelectedTab] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = grievances.filter((g) => {
      const matchesTab =
        selectedTab === "All" ||
        (g.currentStatus || "").toLowerCase() === selectedTab.toLowerCase();
      const matchesSearch =
        !q ||
        (g.complainantName || "").toLowerCase().includes(q) ||
        (g.grievanceCode || "").toLowerCase().includes(q) ||
        (g.complainantEmail || "").toLowerCase().includes(q);
      return matchesTab && matchesSearch;
    });

    setFilteredGrievances(filtered);
    if (onFilterChange) onFilterChange();
  }, [grievances, selectedTab, searchQuery, setFilteredGrievances, onFilterChange]);

  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 p-4 border-b border-gray-200 bg-white">
      {/* Tabs */}
      <div className="flex flex-wrap gap-1.5 bg-gray-100 p-1 rounded-lg">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setSelectedTab(tab)}
            className={`py-1.5 px-3.5 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
              selectedTab === tab
                ? "bg-gray-900 text-white shadow-xs"
                : "text-gray-700 hover:bg-gray-200"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Search Bar */}
      <div className="relative w-full lg:w-72 shrink-0">
        <Search
          size={15}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search name, email, or code..."
          className="w-full pl-9 pr-3 py-2 text-sm bg-gray-50 border border-gray-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-gray-800/15 focus:border-gray-800 transition"
        />
      </div>
    </div>
  );
};

export default FilterTabs;
