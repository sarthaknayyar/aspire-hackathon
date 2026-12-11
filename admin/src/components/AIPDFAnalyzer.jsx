import { useState } from "react";
import { marked } from "marked";
import DOMPurify from "dompurify";
import {
  UploadCloud,
  FileText,
  Sparkles,
  CheckCircle2,
  Send,
  Copy,
  Check,
  RotateCcw,
} from "lucide-react";

const API_BASE_URL = "https://aspire-hackathon.onrender.com";

const quickQueries = [
  "Summarize this document in bullet points",
  "List all key dates, amounts, and reference numbers",
  "What action is requested by the complainant?",
];

function preprocessMarkdown(raw) {
  if (!raw) return "";
  const lines = raw.replace(/\r\n/g, "\n").split("\n");
  const out = [];
  let inTable = false;
  let pendingRow = null;
  let expectedCols = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    if (pendingRow !== null) {
      pendingRow += "<br>" + trimmed;
      const pipeCount = (pendingRow.match(/\|/g) || []).length;
      if (trimmed.endsWith("|") || pipeCount >= expectedCols + 1) {
        out.push(pendingRow);
        pendingRow = null;
      }
      continue;
    }

    if (
      !inTable &&
      trimmed.startsWith("|") &&
      i + 1 < lines.length &&
      /^\s*\|[\s:-]+\|/.test(lines[i + 1])
    ) {
      inTable = true;
      expectedCols = (trimmed.match(/\|/g) || []).length - 1;
      out.push(line);
      continue;
    }

    if (inTable) {
      if (trimmed === "" || (!trimmed.startsWith("|") && !/^\d+\./.test(trimmed))) {
        inTable = false;
        out.push(line);
        continue;
      }
      if (
        trimmed.startsWith("|") &&
        !trimmed.endsWith("|") &&
        !/^\s*\|[\s:-]+\|/.test(trimmed)
      ) {
        pendingRow = trimmed;
        continue;
      }
    }

    out.push(line);
  }

  if (pendingRow !== null) out.push(pendingRow);
  return out.join("\n");
}

function renderMarkdownToSafeHtml(text) {
  const prepared = preprocessMarkdown(text);
  const rawHtml = marked.parse(prepared, { gfm: true, breaks: false });

  const wrappedTables = rawHtml
    .replace(/<table>/g, '<div class="table-wrap"><table>')
    .replace(/<\/table>/g, "</table></div>");

  DOMPurify.addHook("afterSanitizeAttributes", (node) => {
    if (node.tagName === "A") {
      node.setAttribute("target", "_blank");
      node.setAttribute("rel", "noopener noreferrer");
    }
  });

  const clean = DOMPurify.sanitize(wrappedTables, {
    ADD_ATTR: ["target", "rel"],
  });

  DOMPurify.removeHook("afterSanitizeAttributes");
  return clean;
}

const AIAnalyzer = () => {
  const [pdfFile, setPdfFile] = useState(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [question, setQuestion] = useState("");
  const [rawAnswer, setRawAnswer] = useState("");
  const [answerHtml, setAnswerHtml] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingStatus, setLoadingStatus] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleFileChange = (event) => {
    if (event.target.files.length > 0) {
      setPdfFile(event.target.files[0]);
      setIsInitialized(false);
      setRawAnswer("");
      setAnswerHtml("");
      setFeedback(null);
    }
  };

  const initializeLLM = async () => {
    if (!pdfFile) {
      setFeedback({ type: "error", text: "Please upload a PDF document first." });
      return;
    }
    setLoading(true);
    setFeedback(null);
    setLoadingStatus("Clearing previous PDF data and building embeddings...");

    try {
      const formData = new FormData();
      formData.append("pdf_files", pdfFile);

      const resp = await fetch(`${API_BASE_URL}/init_rag`, {
        method: "POST",
        body: formData,
      });
      const data = await resp.json();

      if (resp.ok) {
        setLoadingStatus("Finalizing vector index...");
        await new Promise((resolve) => setTimeout(resolve, 1000));

        setIsInitialized(true);
        setLoadingStatus("");
        setFeedback({
          type: "success",
          text: `Document indexed (${data.inserted} chunks ready for Q&A).`,
        });
      } else {
        setLoadingStatus("");
        setFeedback({ type: "error", text: data.error || "Initialization failed" });
      }
    } catch (err) {
      console.error("Init error:", err);
      setLoadingStatus("");
      setFeedback({ type: "error", text: "Initialization failed" });
    } finally {
      setLoading(false);
    }
  };

  const askQuestion = async () => {
    if (!isInitialized) {
      setFeedback({ type: "error", text: "Please initialize the AI with a PDF first." });
      return;
    }
    if (!question.trim()) {
      setFeedback({ type: "error", text: "Enter a question to analyze the PDF." });
      return;
    }
    setLoading(true);
    setRawAnswer("");
    setAnswerHtml("");
    setCopied(false);
    setFeedback(null);
    setLoadingStatus("Analyzing document and generating response...");

    try {
      const resp = await fetch(`${API_BASE_URL}/ask_question`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: question }),
      });
      const data = await resp.json();

      if (resp.ok) {
        const text = data.answer || "No answer returned";
        setRawAnswer(text);
        setAnswerHtml(renderMarkdownToSafeHtml(text));
        setLoadingStatus("");
      } else {
        setLoadingStatus("");
        setFeedback({ type: "error", text: data.error || "Failed to get answer" });
      }
    } catch (err) {
      console.error("Ask error:", err);
      setLoadingStatus("");
      setFeedback({ type: "error", text: "Failed to get answer" });
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!rawAnswer) return;
    try {
      await navigator.clipboard.writeText(rawAnswer);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200 bg-gray-50/70 flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-green-700">
            Document Intelligence
          </p>
          <h2 className="text-lg font-bold text-gray-900">AI PDF Analyzer</h2>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border ${
            isInitialized
              ? "bg-green-50 text-green-700 border-green-200"
              : "bg-gray-100 text-gray-600 border-gray-200"
          }`}
        >
          {isInitialized ? <CheckCircle2 size={13} /> : <Sparkles size={13} />}
          {isInitialized ? "Indexed & Ready" : "Upload PDF"}
        </span>
      </div>

      <div className="p-6 space-y-4">
        {/* Step 1: PDF Picker & Init */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <label className="flex-1 flex items-center gap-3 border border-dashed border-gray-300 hover:border-blue-500 rounded-lg px-3.5 py-2.5 bg-gray-50 hover:bg-blue-50/30 transition cursor-pointer min-w-0">
            <div className="w-8 h-8 rounded-md bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
              {pdfFile ? <FileText size={16} /> : <UploadCloud size={16} />}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-gray-800 truncate">
                {pdfFile ? pdfFile.name : "Select supporting PDF"}
              </p>
              <p className="text-[11px] text-gray-500">
                {pdfFile ? `${(pdfFile.size / 1024).toFixed(1)} KB` : "PDF format only"}
              </p>
            </div>
            <input
              type="file"
              accept="application/pdf"
              onChange={handleFileChange}
              disabled={loading}
              className="sr-only"
            />
          </label>

          <button
            type="button"
            onClick={initializeLLM}
            disabled={isInitialized || loading}
            className={`px-4 py-2.5 rounded-lg text-sm font-semibold text-white transition shrink-0 ${
              isInitialized
                ? "bg-green-600 opacity-85 cursor-default"
                : loading
                ? "bg-amber-500 cursor-wait"
                : "bg-blue-600 hover:bg-blue-700 cursor-pointer"
            }`}
          >
            {isInitialized
              ? "Initialized"
              : loading && !isInitialized
              ? "Indexing..."
              : "Initialize AI"}
          </button>
        </div>

        {/* Status / Feedback */}
        {loadingStatus && (
          <div className="flex items-center gap-2.5 px-3.5 py-2.5 bg-amber-50 border border-amber-200 rounded-lg text-xs font-semibold text-amber-800">
            <span className="w-3.5 h-3.5 border-2 border-amber-600 border-t-transparent rounded-full animate-spin shrink-0" />
            {loadingStatus}
          </div>
        )}

        {feedback && (
          <div
            className={`px-3.5 py-2.5 rounded-lg text-xs font-semibold border ${
              feedback.type === "error"
                ? "bg-red-50 border-red-200 text-red-700"
                : "bg-green-50 border-green-200 text-green-700"
            }`}
          >
            {feedback.text}
          </div>
        )}

        {/* Quick Query Chips */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-medium text-gray-500 mr-1">Prompts:</span>
          {quickQueries.map((q) => (
            <button
              key={q}
              type="button"
              disabled={!isInitialized || loading}
              onClick={() => setQuestion(q)}
              className="text-xs px-2.5 py-1 rounded-full bg-gray-100 hover:bg-green-50 text-gray-700 hover:text-green-800 border border-gray-200 hover:border-green-300 transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Step 2: Question Composer */}
        <div className="border border-gray-300 focus-within:border-green-600 focus-within:ring-2 focus-within:ring-green-600/15 rounded-xl p-3.5 bg-gray-50 focus-within:bg-white transition">
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={
              isInitialized
                ? "Ask a question about the uploaded PDF..."
                : "Initialize the PDF above to start asking questions..."
            }
            disabled={loading || !isInitialized}
            rows={3}
            className="w-full bg-transparent outline-none resize-none text-sm text-gray-800 placeholder:text-gray-400 disabled:opacity-60"
          />

          <div className="mt-2.5 pt-2.5 border-t border-gray-200 flex justify-end">
            <button
              type="button"
              onClick={askQuestion}
              disabled={loading || !isInitialized}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white text-sm font-semibold transition cursor-pointer disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed"
            >
              <Send size={14} />
              {loading && isInitialized ? "Analyzing..." : "Ask Question"}
            </button>
          </div>
        </div>

        {/* Rendered Markdown Output */}
        {(answerHtml || (loading && isInitialized)) && (
          <div className="border border-gray-200 rounded-xl overflow-hidden bg-gray-50/60">
            <div className="px-4 py-2.5 bg-white border-b border-gray-200 flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-green-700">
                AI Analysis
              </span>
              {answerHtml && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium text-gray-600 hover:text-green-700 hover:bg-green-50 border border-gray-200 transition cursor-pointer"
                  >
                    {copied ? (
                      <Check size={12} className="text-green-600" />
                    ) : (
                      <Copy size={12} />
                    )}
                    {copied ? "Copied" : "Copy"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setRawAnswer("");
                      setAnswerHtml("");
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium text-gray-500 hover:text-gray-800 hover:bg-gray-100 border border-gray-200 transition cursor-pointer"
                  >
                    <RotateCcw size={12} />
                    Clear
                  </button>
                </div>
              )}
            </div>

            <div className="p-5">
              {loading && isInitialized && !answerHtml ? (
                <div className="space-y-2.5 animate-pulse">
                  <div className="h-4 bg-green-100 rounded w-1/3" />
                  <div className="h-3 bg-gray-200 rounded w-full" />
                  <div className="h-3 bg-gray-200 rounded w-5/6" />
                </div>
              ) : (
                <div
                  className="ai-markdown"
                  dangerouslySetInnerHTML={{ __html: answerHtml }}
                />
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIAnalyzer;
