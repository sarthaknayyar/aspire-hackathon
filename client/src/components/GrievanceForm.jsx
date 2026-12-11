import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import { UploadCloud, FileText, ArrowLeft, AlertTriangle } from "lucide-react";

const mainCategories = [
  { value: "billing", label: "Billing Issues" },
  { value: "technical", label: "Technical Problems" },
  { value: "customer_service", label: "Customer Service" },
  { value: "general", label: "General Inquiry" },
];

const subcategories = {
  billing: [
    { value: "payment_failed", label: "Payment Failed" },
    { value: "refund", label: "Refund Request" },
  ],
  technical: [
    { value: "login_issue", label: "Login Issue" },
    { value: "app_crash", label: "App Crashing" },
  ],
  customer_service: [
    { value: "response_delay", label: "Delayed Response" },
    { value: "miscommunication", label: "Miscommunication" },
  ],
  general: [
    { value: "feedback", label: "Feedback" },
    { value: "other", label: "Other" },
  ],
};

const fieldClass =
  "w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm text-gray-800 bg-gray-50 focus:bg-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition";

const GrievanceForm = () => {
  const { department } = useParams();
  const [category, setCategory] = useState("");
  const [subcategory, setSubcategory] = useState("");
  const [description, setDescription] = useState("");
  const [remarks, setRemarks] = useState("");
  const [file, setFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const [showSpamModal, setShowSpamModal] = useState(false);
  const [spamInfo, setSpamInfo] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files?.[0] || null);
  };

  async function handleSubmit(e) {
    e.preventDefault();

    if (!description || description.trim().length < 5) {
      toast.error("Please enter a meaningful description.");
      return;
    }

    setSubmitting(true);
    try {
      const spamResp = await fetch(
        "https://aspire-hackathon.onrender.com/grievance/spam-check",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({ text: description }),
        }
      );

      let spamResult = { spam: false };
      if (spamResp.ok) {
        spamResult = await spamResp.json();
      } else {
        const err = await spamResp
          .json()
          .catch(() => ({ message: spamResp.statusText }));
        toast.error("Spam-check temporarily unavailable: " + (err.message || spamResp.status));
      }

      if (spamResult.spam) {
        setSpamInfo(spamResult);
        setShowSpamModal(true);
      }

      let uploadedFilename = null;
      if (file) {
        const form = new FormData();
        form.append("file", file);

        const uploadResp = await fetch("https://aspire-hackathon.onrender.com/upload", {
          method: "POST",
          body: form,
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        if (!uploadResp.ok) {
          const err = await uploadResp
            .json()
            .catch(() => ({ message: uploadResp.statusText }));
          toast.error("File upload failed: " + (err.message || uploadResp.status));
          return;
        }
        const uploadData = await uploadResp.json();
        uploadedFilename = uploadData.filename;
      }

      const payload = {
        department,
        category,
        subcategory,
        description,
        remarks,
        fileName: uploadedFilename,
        isSpam: !!spamResult.spam,
      };

      const response = await fetch("https://aspire-hackathon.onrender.com/grievance", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(payload),
      });

      if (response.status === 201) {
        toast.success(
          spamResult.spam
            ? "Submitted — flagged as likely spam and will be reviewed."
            : "Grievance submitted successfully!"
        );
        if (spamResult.spam && !showSpamModal) {
          setSpamInfo(spamResult);
          setShowSpamModal(true);
        }
        setTimeout(() => navigate("/homepage"), 1300);
      } else {
        const err = await response
          .json()
          .catch(() => ({ message: response.statusText }));
        toast.error("Failed to submit grievance: " + (err.message || response.status));
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to submit grievance");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-blue-50 to-blue-100 flex">
      <Toaster />

      {/* Left Visual Column */}
      <div
        className="hidden lg:flex lg:w-5/12 bg-cover bg-center relative items-end p-10"
        style={{ backgroundImage: "url('/images/bgg.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-blue-950/85 via-blue-950/35 to-transparent" />
        <div className="relative z-10 text-white max-w-md space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-200">
            Step 2 of 2
          </p>
          <h2 className="text-2xl font-bold tracking-tight">
            Official Grievance Submission
          </h2>
          <p className="text-sm text-blue-100 leading-relaxed">
            Provide clear details and attach any relevant PDF documentation to
            help officers resolve your issue quickly.
          </p>
        </div>
      </div>

      {/* Right Form Column */}
      <div className="w-full lg:w-7/12 flex items-center justify-center p-4 sm:p-8 lg:p-12">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-2xl bg-white border border-blue-200/80 shadow-sm rounded-xl p-6 sm:p-8 space-y-5"
        >
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-gray-200">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-1">
                Grievance Registration
              </p>
              <h1 className="text-2xl font-bold text-gray-800 tracking-tight">
                Submit Your Grievance
              </h1>
            </div>
            <Link
              to="/homepage"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-blue-700"
            >
              <ArrowLeft size={14} />
              Back
            </Link>
          </div>

          {/* Department Name */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
              Department Name
            </label>
            <div className="bg-blue-50/70 border border-blue-200 rounded-lg px-3.5 py-2.5 text-sm font-semibold text-blue-900">
              {department}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Main Category */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                Main Category *
              </label>
              <select
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setSubcategory("");
                }}
                required
                className={fieldClass}
              >
                <option value="" disabled>
                  Select a category
                </option>
                {mainCategories.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Subcategory */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                Subcategory *
              </label>
              <select
                value={subcategory}
                onChange={(e) => setSubcategory(e.target.value)}
                required
                className={fieldClass}
                disabled={!category}
              >
                <option value="" disabled>
                  {category ? "Select a subcategory" : "Select main category first"}
                </option>
                {category &&
                  subcategories[category]?.map((subcat) => (
                    <option key={subcat.value} value={subcat.value}>
                      {subcat.label}
                    </option>
                  ))}
              </select>
            </div>
          </div>

          {/* Complaint */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
              Complaint Details *
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your issue clearly (dates, location, reference numbers)..."
              rows="4"
              required
              className={fieldClass}
            />
          </div>

          {/* Remarks */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
              Additional Remarks
            </label>
            <input
              type="text"
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              placeholder="Optional notes or prior ticket reference"
              className={fieldClass}
            />
          </div>

          {/* Upload PDF */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
              Supporting Document (PDF)
            </label>
            <label className="flex items-center justify-between gap-3 border border-dashed border-gray-300 hover:border-blue-500 rounded-lg px-4 py-3 bg-gray-50 hover:bg-blue-50/40 transition cursor-pointer">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                  {file ? <FileText size={18} /> : <UploadCloud size={18} />}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">
                    {file ? file.name : "Choose a PDF file to attach"}
                  </p>
                  <p className="text-xs text-gray-500">
                    {file
                      ? `${(file.size / 1024).toFixed(1)} KB`
                      : "Optional supporting evidence (.pdf)"}
                  </p>
                </div>
              </div>
              <span className="text-xs font-semibold text-blue-600 shrink-0">
                {file ? "Change" : "Browse"}
              </span>
              <input
                type="file"
                accept="application/pdf"
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>
          </div>

          {/* Submit */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-gradient-to-r from-[#ffb703] to-[#fb8500] text-white px-6 py-3 rounded-lg text-sm font-semibold shadow-xs hover:brightness-105 transition cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting ? "Submitting Grievance..." : "Submit Grievance"}
            </button>
          </div>
        </form>
      </div>

      {/* Spam Modal */}
      {showSpamModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setShowSpamModal(false)}
          />
          <div className="relative z-10 bg-white border border-gray-200 rounded-xl p-6 max-w-md w-full shadow-xl space-y-3">
            <div className="flex items-center gap-2.5 text-red-600">
              <AlertTriangle size={20} />
              <h3 className="text-lg font-bold">Possible Spam Detected</h3>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">
              Our automated system flagged this submission as likely spam
              {spamInfo?.score ? ` (confidence ${spamInfo.score})` : ""}. It has still
              been recorded and queued for officer review.
            </p>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setShowSpamModal(false)}
                className="px-4 py-2 rounded-lg text-sm font-medium bg-gray-100 hover:bg-gray-200 text-gray-800 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GrievanceForm;
