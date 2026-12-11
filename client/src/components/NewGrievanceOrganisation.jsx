import financialServicesGif from "../assets/Bank.gif";
import labourEmploymentGif from "../assets/Labour.gif";
import taxesGif from "../assets/Income.gif";
import postsGif from "../assets/Post.gif";
import telecommunicationsGif from "../assets/Telecomm.gif";
import housingUrbanAffairsGif from "../assets/Housing.gif";
import healthWelfareGif from "../assets/Health.gif";
import training from "../assets/Training.gif";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const cards = [
  {
    icon: financialServicesGif,
    title: "Financial Services (Banking Division)",
  },
  {
    icon: labourEmploymentGif,
    title: "Labour and Employment",
  },
  {
    icon: taxesGif,
    title: "Central Board of Direct Taxes (Income Tax)",
  },
  {
    icon: postsGif,
    title: "Posts",
  },
  {
    icon: telecommunicationsGif,
    title: "Telecommunications",
  },
  {
    icon: training,
    title: "Personnel and Training",
  },
  {
    icon: housingUrbanAffairsGif,
    title: "Housing and Urban Affairs",
  },
  {
    icon: healthWelfareGif,
    title: "Health & Family Welfare",
  },
];

const NewGrievanceOrganisation = () => {
  return (
    <div className="bg-white border border-gray-200 p-6 sm:p-8 rounded-xl shadow-xs max-w-6xl mx-auto">
      <div className="mb-7 pb-4 border-b border-gray-200 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-1">
            Step 1 of 2
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 tracking-tight">
            Select Department / Organisation
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-gray-500">
          Choose the ministry or department relevant to your grievance.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => (
          <Link
            to={`/grievance-form/${encodeURIComponent(card.title)}`}
            key={card.title}
            className="group flex flex-col border border-gray-200 hover:border-blue-500 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-150 bg-white"
          >
            <div className="flex justify-center items-center h-28 bg-blue-100/80 border-b border-blue-200/70 p-4">
              <img
                src={card.icon}
                alt={card.title}
                className="w-16 h-16 object-contain group-hover:scale-105 transition-transform duration-150"
              />
            </div>
            <div className="flex-1 flex items-center justify-between gap-2 px-4 py-3.5 bg-blue-600 group-hover:bg-blue-700 text-white transition-colors">
              <p className="text-sm font-semibold leading-snug">{card.title}</p>
              <ArrowRight
                size={15}
                className="shrink-0 opacity-75 group-hover:translate-x-0.5 transition-transform"
              />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default NewGrievanceOrganisation;
