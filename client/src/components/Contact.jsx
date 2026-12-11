import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, Clock, Newspaper, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto bg-white border border-blue-200/80 rounded-xl shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Section: Contact Information */}
        <div className="lg:col-span-5 bg-blue-50/70 border-b lg:border-b-0 lg:border-r border-blue-200/80 p-7 sm:p-10 flex flex-col justify-between gap-8">
          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-700 mb-1.5">
                Support Desk
              </p>
              <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight">
                Get in Touch
              </h1>
              <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                Reach out through email, phone, or the inquiry form. Our redressal
                support team responds promptly during working hours.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                  <Mail size={16} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Grievance Email
                  </p>
                  <a
                    href="mailto:grievances@uttarpradeshgovt.com"
                    className="text-sm font-semibold text-blue-600 hover:underline break-all"
                  >
                    grievances@uttarpradeshgovt.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                  <Phone size={16} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Helpline
                  </p>
                  <p className="text-sm font-semibold text-blue-600 font-mono">
                    +1 800-123-4567
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                  <Clock size={16} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Support Hours
                  </p>
                  <p className="text-sm text-gray-700">Monday to Friday, 9:00 AM – 6:00 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                  <Newspaper size={16} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Media Inquiries
                  </p>
                  <a
                    href="mailto:mediasupport@uttarpradeshgovt.com"
                    className="text-sm font-semibold text-blue-600 hover:underline break-all"
                  >
                    mediasupport@uttarpradeshgovt.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-blue-200/80 flex items-center justify-between text-sm">
            <span className="text-gray-600">Looking for quick answers?</span>
            <Link
              to="/faqs"
              className="font-semibold text-blue-600 hover:text-blue-800 underline underline-offset-4"
            >
              Read FAQs →
            </Link>
          </div>
        </div>

        {/* Right Section: Contact Form */}
        <div className="lg:col-span-7 p-7 sm:p-10">
          <h2 className="text-xl font-bold text-gray-800 mb-1">Send a Message</h2>
          <p className="text-sm text-gray-500 mb-6">
            Share feedback, suggestions, or general portal inquiries.
          </p>

          {submitted ? (
            <div className="rounded-xl bg-blue-50 border border-blue-200 p-6 text-center space-y-3">
              <CheckCircle2 size={36} className="mx-auto text-blue-600" />
              <h3 className="text-lg font-bold text-gray-800">Message Received</h3>
              <p className="text-sm text-gray-600 max-w-md mx-auto">
                Thank you for reaching out. Our support team will review your message and
                respond shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-2 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                    First Name
                  </label>
                  <input
                    type="text"
                    placeholder="First name"
                    required
                    className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-lg bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                    Last Name
                  </label>
                  <input
                    type="text"
                    placeholder="Last name"
                    required
                    className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-lg bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 outline-none transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  required
                  className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-lg bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 outline-none transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                  Phone Number
                </label>
                <div className="grid grid-cols-4 gap-3">
                  <select className="col-span-1 px-3 py-2.5 text-sm border border-gray-300 rounded-lg bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 outline-none transition">
                    <option value="+91">+91</option>
                    <option value="+1">+1</option>
                    <option value="+62">+62</option>
                  </select>
                  <input
                    type="tel"
                    placeholder="Phone number"
                    className="col-span-3 px-3.5 py-2.5 text-sm border border-gray-300 rounded-lg bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 outline-none transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                  Message
                </label>
                <textarea
                  placeholder="How can we help?"
                  rows="4"
                  required
                  className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-lg bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 outline-none transition"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-3 rounded-lg shadow-xs transition cursor-pointer"
              >
                Submit Inquiry
              </button>
            </form>
          )}

          <p className="text-xs text-gray-500 mt-4">
            By contacting us, you agree to our{" "}
            <a href="#" className="text-blue-600 underline">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="#" className="text-blue-600 underline">
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
