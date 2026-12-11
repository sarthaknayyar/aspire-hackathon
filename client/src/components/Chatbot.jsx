import { useState, useRef } from "react";
import axios from "axios";
import { Mic, MicOff, Send, Sparkles, Copy, Check, RotateCcw } from "lucide-react";
import DOMPurify from "dompurify";
import { marked } from "marked";

const API_BASE =
  import.meta.env.VITE_API_BASE_URL || "https://aspire-hackathon.onrender.com";

const examplePrompts = [
  "My passport renewal has been delayed for 6 weeks",
  "Frequent power outages in my locality",
  "Income tax refund not credited after assessment",
];

// Normalize malformed multi-line markdown table cells before parsing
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

    // Detect table header + separator row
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
      if (trimmed.startsWith("|") && !trimmed.endsWith("|") && !/^\s*\|[\s:-]+\|/.test(trimmed)) {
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
  const rawHtml = marked.parse(prepared, {
    gfm: true,
    breaks: false,
  });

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

const Chatbot = () => {
  const [question, setQuestion] = useState("");
  const [rawAnswer, setRawAnswer] = useState("");
  const [answerHtml, setAnswerHtml] = useState("");
  const [loading, setLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [copied, setCopied] = useState(false);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const handleVoiceInput = async () => {
    if (!isRecording) {
      audioChunksRef.current = [];
      navigator.mediaDevices.getUserMedia({ audio: true }).then((stream) => {
        mediaRecorderRef.current = new MediaRecorder(stream);
        mediaRecorderRef.current.ondataavailable = (event) => {
          if (event.data.size > 0) {
            audioChunksRef.current.push(event.data);
          }
        };
        mediaRecorderRef.current.start();
        setIsRecording(true);
      });
    } else {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.onstop = async () => {
        setIsRecording(false);
        const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" });
        await sendAudioToAssemblyAI(audioBlob);
      };
    }
  };

  const sendAudioToAssemblyAI = async (audioBlob) => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("audio", audioBlob, "recording.webm");

      const response = await axios.post(
        "https://aspire-hackathon.onrender.com/api/transcribe",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      const transcriptText = response.data.text;
      if (transcriptText) {
        setQuestion((prev) => (prev ? prev + " " + transcriptText : transcriptText));
      } else {
        setQuestion("Transcription failed. Try again.");
      }
    } catch (error) {
      console.error("AssemblyAI proxy error:", error);
      setQuestion("Speech recognition error. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const fetchGrievanceResponse = async () => {
    if (!question || question.trim().length === 0) {
      const msg = "Please describe your issue first (type or record).";
      setRawAnswer(msg);
      setAnswerHtml(renderMarkdownToSafeHtml(msg));
      return;
    }

    setRawAnswer("");
    setAnswerHtml("");
    setCopied(false);
    setLoading(true);

    try {
      const prompt = `Classify and provide clear, step-by-step guidance on how a citizen can file a government grievance in India for the following issue. Respond in the same language as the user's query using clean Markdown headings, bullet/numbered lists, and compact single-line table rows (do not put newlines inside table cells). Issue: ${question.trim()}`;

      const resp = await axios.post(
        `${API_BASE}/api/gemini/generate`,
        { prompt },
        {
          headers: { "Content-Type": "application/json" },
          timeout: 60000,
        }
      );

      let text =
        resp?.data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        resp?.data?.output?.[0]?.content?.text ||
        resp?.data?.candidates?.[0]?.content?.[0]?.text ||
        null;

      if (!text) {
        const asString = JSON.stringify(resp.data).slice(0, 5000);
        console.warn("Unexpected Gemini response shape:", resp.data);
        text = `No readable text returned by model. Raw output (truncated): ${asString}`;
      }

      setRawAnswer(text);
      setAnswerHtml(renderMarkdownToSafeHtml(text));
    } catch (err) {
      console.error("Gemini proxy error:", err?.response?.data || err.message || err);
      const msg =
        err?.response?.data?.error?.details ||
        err?.response?.data?.error ||
        err?.message ||
        "Request failed";
      const errText = `An error occurred: ${msg}`;
      setRawAnswer(errText);
      setAnswerHtml(renderMarkdownToSafeHtml(errText));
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
      // ignore clipboard failures
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white border border-gray-200 shadow-xs rounded-xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-blue-50/50">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-0.5">
              AI Department Guide
            </p>
            <h1 className="text-xl font-bold text-gray-900">
              Government Grievance Chatbot
            </h1>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 bg-blue-100 px-2.5 py-1 rounded-full w-fit">
            <Sparkles size={13} />
            Voice &amp; Text Supported
          </span>
        </div>

        <div className="p-6 space-y-5">
          {/* Quick Prompts */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-gray-500">Examples:</span>
            {examplePrompts.map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => setQuestion(sample)}
                className="text-xs px-3 py-1.5 rounded-full bg-gray-100 hover:bg-blue-50 text-gray-700 hover:text-blue-700 border border-gray-200 hover:border-blue-300 transition cursor-pointer"
              >
                {sample}
              </button>
            ))}
          </div>

          {/* Composer */}
          <div className="border border-gray-300 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 rounded-xl p-4 bg-gray-50 focus-within:bg-white transition">
            <textarea
              className="w-full bg-transparent outline-none resize-none text-sm sm:text-base text-gray-800 placeholder:text-gray-400"
              placeholder="Describe your issue (e.g., passport delay, electricity problem, pension issue)..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              rows={3}
            />

            <div className="mt-3 pt-3 border-t border-gray-200 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleVoiceInput}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                  isRecording
                    ? "bg-red-50 border-red-300 text-red-600 animate-pulse"
                    : "bg-white border-gray-300 text-gray-700 hover:border-blue-400 hover:text-blue-600"
                }`}
              >
                {isRecording ? <MicOff size={15} /> : <Mic size={15} />}
                {isRecording ? "Stop Recording" : "Voice Input"}
              </button>

              <button
                type="button"
                onClick={fetchGrievanceResponse}
                disabled={loading}
                className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold px-5 py-2 rounded-lg transition cursor-pointer disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    Get Guidance
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Formatted Response Section */}
          <div className="bg-gray-50/70 border border-gray-200 rounded-xl overflow-hidden">
            <div className="px-5 py-3 bg-white border-b border-gray-200 flex items-center justify-between gap-3">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-blue-700">
                Recommended Department &amp; Steps
              </p>
              {answerHtml && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium text-gray-600 hover:text-blue-700 hover:bg-blue-50 border border-gray-200 transition cursor-pointer"
                  >
                    {copied ? <Check size={13} className="text-green-600" /> : <Copy size={13} />}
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

            <div className="p-5 sm:p-6 min-h-[140px]">
              {loading && !answerHtml ? (
                <div className="space-y-3 animate-pulse">
                  <div className="h-4 bg-blue-100 rounded w-1/3" />
                  <div className="h-3 bg-gray-200 rounded w-full" />
                  <div className="h-3 bg-gray-200 rounded w-5/6" />
                  <div className="h-3 bg-gray-200 rounded w-2/3" />
                </div>
              ) : answerHtml ? (
                <div
                  className="chatbot-markdown"
                  dangerouslySetInnerHTML={{ __html: answerHtml }}
                />
              ) : (
                <p className="text-sm text-gray-500">
                  Your guidance, recommended department, and filing steps will appear here.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
