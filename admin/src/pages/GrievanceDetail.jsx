import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import AIPDFAnalyzer from "../components/AIPDFAnalyzer";
import Confetti from "react-confetti";
import {
  ArrowLeft,
  FileText,
  ExternalLink,
  CheckCircle2,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const stageColors = {
  "Complaint Filed": {
    default: "bg-green-100 text-green-700 border-green-200 hover:bg-green-200",
    active: "bg-green-500 text-white border-green-600 shadow-xs",
  },
  "Under Review": {
    default: "bg-yellow-100 text-yellow-700 border-yellow-200 hover:bg-yellow-200",
    active: "bg-yellow-500 text-white border-yellow-600 shadow-xs",
  },
  Investigation: {
    default: "bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-200",
    active: "bg-blue-500 text-white border-blue-600 shadow-xs",
  },
  "Resolution Provided": {
    default: "bg-gray-200 text-gray-800 border-gray-300 hover:bg-gray-300",
    active: "bg-gray-700 text-white border-gray-800 shadow-xs",
  },
};

const stages = [
  "Complaint Filed",
  "Under Review",
  "Investigation",
  "Resolution Provided",
];

function GrievanceDetail() {
  const { grievanceCode } = useParams();
  const [grievance, setGrievance] = useState(null);
  const [loading, setLoading] = useState(true);

  const [currentStage, setCurrentStage] = useState("Complaint Filed");
  const [currentStatus, setCurrentStatus] = useState("Complaint Filed");
  const [showPopup, setShowPopup] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchGrievance = async () => {
      try {
        const response = await fetch(
          `https://aspire-hackathon.onrender.com/grievance/grievanceCode/${grievanceCode}`,
          {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
          }
        );
        if (response.ok) {
          const data = await response.json();
          setGrievance(data);

          const savedStatus =
            data.currentStatus || data.currentStage || "Complaint Filed";
          setCurrentStatus(savedStatus);
          setCurrentStage(savedStatus);
        } else {
          console.error("Error fetching grievance:", response.statusText);
        }
      } catch (error) {
        console.error("Network error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGrievance();
  }, [grievanceCode]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="w-10 h-10 border-4 border-gray-300 border-t-green-600 rounded-full animate-spin" />
      </div>
    );
  }

  if (!grievance) {
    return (
      <div className="max-w-lg mx-auto mt-12 bg-white border border-gray-200 rounded-xl p-8 text-center space-y-3 shadow-xs">
        <p className="text-base font-semibold text-gray-800">No grievance found</p>
        <p className="text-sm text-gray-500">
          Please check the reference ID and try again.
        </p>
        <Link
          to="/clients"
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:underline"
        >
          <ArrowLeft size={15} />
          Back to Grievances
        </Link>
      </div>
    );
  }

  const showFile = async () => {
    setNotice(null);
    if (!grievance.fileName) {
      setNotice({ type: "error", text: "No supporting document was attached." });
      return;
    }
    try {
      const response = await fetch(
        `https://aspire-hackathon.onrender.com/download/${grievance.fileName}`,
        { method: "GET" }
      );

      if (response.ok) {
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        window.open(url, "_blank");
      } else {
        setNotice({ type: "error", text: "Uploaded file was not found on server." });
      }
    } catch (error) {
      console.error("Error fetching file:", error);
      setNotice({ type: "error", text: "Failed to open uploaded file." });
    }
  };

  const aiResolvedToggle = async () => {
    setNotice(null);
    const prevAiResolved = grievance.aiResolved;
    const prevStage = currentStatus;

    const newAiResolved = !prevAiResolved;
    const targetStage = newAiResolved ? "Resolution Provided" : "Complaint Filed";

    setGrievance((g) => ({ ...g, aiResolved: newAiResolved }));
    setCurrentStage(targetStage);
    setCurrentStatus(targetStage);

    try {
      const response = await fetch(
        `https://aspire-hackathon.onrender.com/grievance/grievanceCode/${grievanceCode}`,
        {
          method: "PUT",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            currentStatus: targetStage,
            aiResolved: newAiResolved,
          }),
        }
      );

      if (!response.ok) {
        setGrievance((g) => ({ ...g, aiResolved: prevAiResolved }));
        setCurrentStage(prevStage);
        setCurrentStatus(prevStage);
        const err = await response.json().catch(() => ({}));
        setNotice({
          type: "error",
          text: "Failed to update AI flag: " + (err.message || response.status),
        });
        return;
      }

      if (newAiResolved) {
        setShowPopup(true);
        setShowConfetti(true);
        setTimeout(() => {
          setShowPopup(false);
          setShowConfetti(false);
          navigate("/");
        }, 3000);
      }
    } catch (err) {
      console.error("Error updating AI flag:", err);
      setGrievance((g) => ({ ...g, aiResolved: prevAiResolved }));
      setCurrentStage(prevStage);
      setCurrentStatus(prevStage);
      setNotice({ type: "error", text: "Network error while updating AI flag." });
    }
  };

  const handleStageSelect = (stage) => {
    setNotice(null);
    setCurrentStage(stage);
  };

  const handleSave = async () => {
    if (currentStage === currentStatus) return;

    setSaving(true);
    setNotice(null);
    try {
      const response = await fetch(
        `https://aspire-hackathon.onrender.com/grievance/grievanceCode/${grievanceCode}`,
        {
          method: "PUT",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ currentStatus: currentStage }),
        }
      );

      if (response.ok) {
        setCurrentStatus(currentStage);

        if (currentStage === "Resolution Provided") {
          setShowPopup(true);
          setShowConfetti(true);
          setTimeout(() => {
            setShowPopup(false);
            setShowConfetti(false);
            navigate("/");
          }, 3000);
        } else {
          setTimeout(() => {
            navigate("/");
          }, 1000);
        }
      } else {
        const err = await response.json().catch(() => ({}));
        setNotice({
          type: "error",
          text: "Failed to save status: " + (err.message || response.status),
        });
      }
    } catch (error) {
      console.error("Error saving status:", error);
      setNotice({ type: "error", text: "Failed to save status." });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {showConfetti && (
        <div className="fixed inset-0 z-50 pointer-events-none">
          <Confetti numberOfPieces={600} recycle={false} />
        </div>
      )}

      {showPopup && <div className="fixed inset-0 bg-black/50 z-40" />}
      {showPopup && (
        <div className="fixed inset-0 flex justify-center items-center z-50 p-4">
          <div className="p-7 bg-white border border-gray-200 rounded-xl shadow-xl text-center max-w-sm w-full space-y-2">
            <CheckCircle2 size={36} className="mx-auto text-green-600" />
            <h2 className="text-xl font-bold text-green-700">Grievance Resolved</h2>
            <p className="text-sm text-gray-600">
              The issue has been marked resolved and saved.
            </p>
          </div>
        </div>
      )}

      {/* Top Case Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <Link
            to="/clients"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-green-700 transition"
          >
            <ArrowLeft size={14} />
            Back to Grievances
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
              Grievance Case File
            </h2>
            <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-md bg-white border border-gray-200 text-gray-700">
              {grievance.grievanceCode}
            </span>
          </div>
        </div>

        <span
          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border w-fit ${
            stageColors[currentStatus]?.default || "bg-gray-100 text-gray-700 border-gray-200"
          }`}
        >
          Current: {currentStatus}
        </span>
      </div>

      {notice && (
        <div
          className={`rounded-lg px-4 py-3 text-sm font-medium border ${
            notice.type === "error"
              ? "bg-red-50 border-red-200 text-red-700"
              : "bg-green-50 border-green-200 text-green-700"
          }`}
        >
          {notice.text}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Case Metadata */}
        <div className="lg:col-span-5 bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50/70">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-700">
              Complainant &amp; Issue Details
            </h3>
          </div>

          <div className="p-6 space-y-5 text-sm">
            <dl className="divide-y divide-gray-100">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-gray-500">Complainant</dt>
                <dd className="font-semibold text-gray-900 text-right">
                  {grievance.complainantName}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-gray-500">Email</dt>
                <dd className="text-gray-800 text-right break-all">
                  {grievance.complainantEmail}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-gray-500">Date of Filing</dt>
                <dd className="text-gray-800 tabular-nums">
                  {grievance.createdAt
                    ? new Date(grievance.createdAt).toISOString().split("T")[0]
                    : "—"}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between items-center gap-4">
                <dt className="text-gray-500">AI Spam Check</dt>
                <dd>
                  {grievance.isSpam ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-50 text-red-700 border border-red-200">
                      <ShieldAlert size={12} />
                      Flagged as Spam
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-green-50 text-green-700 border border-green-200">
                      <ShieldCheck size={12} />
                      Verified (Clean)
                    </span>
                  )}
                </dd>
              </div>
            </dl>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                Issue Description
              </p>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-3.5 text-gray-800 leading-relaxed">
                {grievance.description}
              </div>
            </div>

            <label className="flex items-center justify-between gap-3 p-3.5 rounded-lg border border-gray-200 bg-gray-50/70 hover:bg-gray-100/70 transition cursor-pointer">
              <div className="flex items-center gap-2.5">
                <Sparkles size={16} className="text-green-600 shrink-0" />
                <div>
                  <p className="font-semibold text-gray-800">
                    AI Assistance Used for Resolution
                  </p>
                  <p className="text-xs text-gray-500">
                    Marks this case resolved using AI guidance
                  </p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={!!grievance.aiResolved}
                className="w-4 h-4 cursor-pointer accent-green-600 shrink-0"
                onChange={aiResolvedToggle}
              />
            </label>

            <button
              type="button"
              onClick={showFile}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 hover:border-blue-400 text-sm font-semibold text-gray-800 hover:text-blue-700 transition cursor-pointer"
            >
              <FileText size={16} />
              View Uploaded Document
              <ExternalLink size={14} className="opacity-70" />
            </button>
          </div>
        </div>

        {/* Right: Stage Controls + AI PDF Analyzer */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-gray-200 rounded-xl shadow-xs p-6">
            <div className="mb-4 pb-3 border-b border-gray-100">
              <h3 className="text-base font-bold text-gray-800">
                Grievance Progress
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Select a workflow stage and save to notify status tracking.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 mb-5">
              {stages.map((stage) => (
                <button
                  key={stage}
                  type="button"
                  onClick={() => handleStageSelect(stage)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition cursor-pointer ${
                    currentStage === stage
                      ? stageColors[stage].active
                      : stageColors[stage].default
                  }`}
                >
                  {stage}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleSave}
                disabled={saving || currentStage === currentStatus}
                className={`px-5 py-2 rounded-lg text-sm font-semibold transition ${
                  saving
                    ? "opacity-60 cursor-wait bg-gray-300 text-gray-700"
                    : currentStage === currentStatus
                    ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                    : "bg-gradient-to-r from-[#ffb703] to-[#fb8500] text-white shadow-xs hover:brightness-105 cursor-pointer"
                }`}
              >
                {saving ? "Saving..." : "Save Status"}
              </button>

              <button
                type="button"
                onClick={() => setCurrentStage(currentStatus)}
                className="px-4 py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50 transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={saving || currentStage === currentStatus}
              >
                Cancel
              </button>
            </div>
          </div>

          <AIPDFAnalyzer />
        </div>
      </div>
    </div>
  );
}

export default GrievanceDetail;
