import { useState, useEffect } from "react";
import { User, Mail, Globe, Calendar, MapPin, Landmark, Edit3 } from "lucide-react";

const AccountDetails = () => {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("personal");

  useEffect(() => {
    fetch("https://aspire-hackathon.onrender.com/user/userInfo", {
      method: "GET",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Unauthorized");
        return res.json();
      })
      .then((data) => {
        setUser(data);
      })
      .catch((err) => {
        console.error("User not logged in", err);
      });
  }, []);

  if (!user) {
    return (
      <div className="max-w-5xl mx-auto bg-white border border-gray-200 rounded-xl p-10 text-center text-sm text-gray-500">
        Loading account details...
      </div>
    );
  }

  const personalInfo = [
    { label: "Name", value: user.name || "N/A", icon: <User size={18} /> },
    { label: "Date of Birth", value: user.dob || "N/A", icon: <Calendar size={18} /> },
    { label: "Language", value: user.language || "English (US)", icon: <Globe size={18} /> },
    { label: "Contactable at", value: user.email || "N/A", icon: <Mail size={18} /> },
  ];

  const addressInfo = user.address
    ? [
        {
          label: "Locality",
          value: user.address.state || `${user.address}`,
          icon: <MapPin size={18} />,
        },
        {
          label: "City",
          value: user.address.district || `${user.city}`,
          icon: <Landmark size={18} />,
        },
        {
          label: "Pincode",
          value: user.address.pincode || `${user.pincode}`,
          icon: <Edit3 size={18} />,
        },
        {
          label: "State",
          value: user.address.locality || `${user.state}`,
          icon: <MapPin size={18} />,
        },
      ]
    : [];

  const tabs = [
    { id: "personal", label: "Personal Information" },
    { id: "address", label: "Address" },
    { id: "status", label: "View Status" },
  ];

  return (
    <div className="max-w-5xl mx-auto bg-white border border-gray-200 shadow-xs rounded-xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
      {/* Left Sidebar */}
      <div className="md:col-span-4 bg-blue-50/60 border-b md:border-b-0 md:border-r border-gray-200 p-6 space-y-6">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center shrink-0">
            <User size={22} />
          </div>
          <div className="min-w-0">
            <h2 className="text-base font-bold text-gray-800 truncate">{user.name}</h2>
            <p className="text-xs text-gray-500 truncate">{user.email}</p>
          </div>
        </div>

        <ul className="space-y-1">
          {tabs.map((tab) => (
            <li key={tab.id}>
              <button
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-white text-blue-600 border-l-4 border-blue-600 shadow-xs font-semibold"
                    : "text-gray-700 hover:bg-white/70 hover:text-blue-600"
                }`}
              >
                {tab.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Right Content */}
      <div className="md:col-span-8 p-6 sm:p-8">
        <div className="pb-4 mb-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-800">
            {tabs.find((t) => t.id === activeTab)?.label}
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            {activeTab === "personal"
              ? "Review your personal details, including name, language, and contact email."
              : activeTab === "address"
              ? "Review your registered address details for official correspondence."
              : "Track the status of your submitted applications or requests."}
          </p>
        </div>

        {activeTab === "personal" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {personalInfo.map((item) => (
              <div
                key={item.label}
                className="bg-gray-50 border border-gray-200 p-4 rounded-lg flex items-start justify-between gap-3"
              >
                <div className="min-w-0">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    {item.label}
                  </h3>
                  <p className="text-sm font-semibold text-gray-800 mt-1 break-all">
                    {item.value}
                  </p>
                </div>
                <div className="text-blue-600 shrink-0">{item.icon}</div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "address" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {addressInfo.length > 0 ? (
              addressInfo.map((item) => (
                <div
                  key={item.label}
                  className="bg-gray-50 border border-gray-200 p-4 rounded-lg flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                      {item.label}
                    </h3>
                    <p className="text-sm font-semibold text-gray-800 mt-1 break-words">
                      {item.value}
                    </p>
                  </div>
                  <div className="text-blue-600 shrink-0">{item.icon}</div>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-600">No address information available.</p>
            )}
          </div>
        )}

        {activeTab === "status" && (
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-5 text-sm text-gray-700">
            Use the <strong>Check Status</strong> or <strong>Appeal Dashboard</strong> tabs in
            the sidebar to inspect live grievance updates.
          </div>
        )}
      </div>
    </div>
  );
};

export default AccountDetails;
