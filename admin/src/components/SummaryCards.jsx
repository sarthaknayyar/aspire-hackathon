import { CheckCircle, Hourglass, List } from "lucide-react";

const SummaryCards = ({ grievances = [] }) => {
  const totalGrievances = grievances.length;
  const pendingGrievances = grievances.filter(
    (g) =>
      g.currentStatus !== "Resolution Provided" && g.currentStatus !== "Rejected"
  ).length;
  const closedGrievances = totalGrievances - pendingGrievances;

  const cards = [
    {
      title: "Total Grievances",
      value: totalGrievances,
      icon: List,
      iconClass: "bg-blue-50 text-blue-500 border-blue-100",
      borderTop: "border-t-blue-500",
    },
    {
      title: "Pending Grievances",
      value: pendingGrievances,
      icon: Hourglass,
      iconClass: "bg-yellow-50 text-yellow-500 border-yellow-100",
      borderTop: "border-t-yellow-500",
    },
    {
      title: "Resolution Provided",
      value: closedGrievances,
      icon: CheckCircle,
      iconClass: "bg-green-50 text-green-500 border-green-100",
      borderTop: "border-t-green-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.title}
            className={`p-5 bg-white border border-gray-200 border-t-4 ${card.borderTop} rounded-xl shadow-xs flex items-center justify-between`}
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                {card.title}
              </p>
              <h2 className="text-3xl font-extrabold text-gray-900 mt-1.5 tabular-nums">
                {card.value}
              </h2>
            </div>
            <div
              className={`w-11 h-11 rounded-lg border flex items-center justify-center shrink-0 ${card.iconClass}`}
            >
              <Icon size={20} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SummaryCards;
