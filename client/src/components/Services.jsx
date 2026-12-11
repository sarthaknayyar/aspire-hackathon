import { Link } from "react-router-dom";
import { FilePlus2, Activity, Headset, Megaphone, ArrowUpRight } from "lucide-react";

const serviceItems = [
  {
    title: "File Complaints",
    description: "Submit structured grievances to central or state departments in minutes.",
    icon: FilePlus2,
    to: "/complaints",
  },
  {
    title: "Track Status",
    description: "Look up real-time progress using your grievance registration code.",
    icon: Activity,
    to: "/status",
  },
  {
    title: "Get Support",
    description: "Consult the AI grievance guide or reach support officials directly.",
    icon: Headset,
    to: "/contact",
  },
  {
    title: "Read FAQs",
    description: "Review redressal timelines, escalation rules, and eligibility guidelines.",
    icon: Megaphone,
    to: "/faqs",
  },
];

const Services = () => {
  return (
    <section className="bg-blue-800 text-white py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 pb-6 border-b border-blue-700">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-200 mb-2">
              Citizen Services
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Our Services
            </h2>
          </div>
          <p className="text-base text-blue-200 max-w-md">
            We are committed to resolving your complaints efficiently with clear escalation paths.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {serviceItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                to={item.to}
                className="group p-6 bg-blue-700/90 hover:bg-blue-700 border border-blue-600/80 hover:border-blue-400 rounded-xl transition-all duration-150 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-lg bg-blue-800/80 border border-blue-500/50 flex items-center justify-center text-white">
                      <Icon size={20} />
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="text-blue-200 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                  <p className="text-sm text-blue-100 leading-relaxed">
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

export default Services;
