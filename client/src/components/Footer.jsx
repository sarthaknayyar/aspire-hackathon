import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-auto">
      {/* First Stripe */}
      <div className="bg-blue-700 text-white py-4 px-4 sm:px-6 lg:px-8 border-t border-blue-600">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-xs sm:text-sm leading-relaxed text-blue-50">
            This site is designed, developed &amp; hosted by{" "}
            <strong className="text-white">National Informatics Centre</strong>, Ministry of
            Electronics &amp; IT (MeitY), Government of India and Content owned by{" "}
            <strong className="text-white">
              Department of Administrative Reforms &amp; Public Grievances
            </strong>
            .
          </p>
        </div>
      </div>

      {/* Second Stripe */}
      <div className="bg-gray-900 text-gray-300 py-8 px-4 sm:px-6 lg:px-8 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <p className="text-sm font-semibold text-white">JansunwAI Portal</p>
            <p className="text-gray-400">
              Compatible with Google Chrome, Mozilla Firefox, Microsoft Edge, and Safari.
            </p>
            <p className="text-gray-400">Best viewed in 1440 × 900 resolution or higher.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-gray-300">
            <Link to="/faqs" className="hover:text-white transition-colors">
              FAQs
            </Link>
            <Link to="/complaints" className="hover:text-white transition-colors">
              Lodge Grievance
            </Link>
            <Link to="/status" className="hover:text-white transition-colors">
              Track Status
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Contact Us
            </Link>
          </div>

          <div className="space-y-1 text-center md:text-right text-gray-400">
            <p>
              Disclaimer | Website Policies | Web Information Manager | Version 7.0.01092019.0.0
            </p>
            <p>Copyright © 2025 | Last Updated On: 24-01-2025</p>
            <p>
              Total Visitors:{" "}
              <strong className="font-mono text-gray-200 tabular-nums">4,254,451</strong> (since
              19-01-2024)
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
