import { Link } from "react-router-dom";
import {
  MessageSquareHeart,
  BookOpenCheck,
  Scale,
  Landmark,
  Wrench,
  FileText,
} from "lucide-react";

const onlineServiceItems = [
  {
    title: "Submit Feedback on Resolution",
    description:
      "Provide feedback on how your grievance was handled and suggest process improvements.",
    icon: MessageSquareHeart,
    to: "/contact",
  },
  {
    title: "Access Knowledge Base & FAQs",
    description:
      "Find answers to common grievances, procedures, and timelines to resolve issues faster.",
    icon: BookOpenCheck,
    to: "/faqs",
  },
  {
    title: "Appeal a Decision",
    description:
      "Request a review or escalation if you are unsatisfied with the resolution provided.",
    icon: Scale,
    to: "/status",
  },
  {
    title: "Government Schemes & Benefits",
    description:
      "Check department channels and raise concerns regarding public welfare programs.",
    icon: Landmark,
    to: "/complaints",
  },
  {
    title: "Public Service Issues",
    description:
      "Report problems related to roads, water supply, electricity, telecommunications, and sanitation.",
    icon: Wrench,
    to: "/complaints",
  },
  {
    title: "Legal & Administrative Concerns",
    description:
      "Seek assistance for administrative delays or documentation issues in public offices.",
    icon: FileText,
    to: "/complaints",
  },
];

const OnlineServices = () => {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-700 mb-2">
              Portal Directory
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-800 tracking-tight">
              Explore Online Services
            </h2>
          </div>
          <Link
            to="/complaints"
            className="text-sm font-semibold text-blue-700 hover:text-blue-900 underline underline-offset-4"
          >
            Browse all departments →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {onlineServiceItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                to={item.to}
                className="group bg-white border border-gray-200 hover:border-blue-400 p-6 rounded-xl shadow-xs hover:shadow-md transition-all duration-150 flex items-start gap-4"
              >
                <div className="w-11 h-11 shrink-0 rounded-lg bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center transition-colors">
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-800 group-hover:text-blue-800 transition-colors mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OnlineServices;
