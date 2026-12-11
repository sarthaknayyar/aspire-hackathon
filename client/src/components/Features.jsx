const featureItems = [
  {
    step: "01",
    image: "/images/bg8.png",
    title: "Easy Complaint Registration",
    description:
      "Submit grievances with supporting documents and automatic department routing in just a few steps.",
  },
  {
    step: "02",
    image: "/images/bg9.png",
    title: "Track Your Complaint",
    description:
      "Monitor status transitions and officer remarks in real time using your unique registration code.",
  },
  {
    step: "03",
    image: "/images/bg10.png",
    title: "Fast & Transparent Resolution",
    description:
      "AI-assisted triage and accountable department workflows ensure timely closure and clear records.",
  },
];

const Features = () => {
  return (
    <section className="bg-gradient-to-br from-blue-50 to-blue-100 py-16 md:py-20 border-b border-blue-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-700 mb-2">
            How It Works
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-800 tracking-tight">
            A Platform for Efficient Grievance Redressal
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {featureItems.map((item) => (
            <article
              key={item.step}
              className="group bg-white border border-blue-200/80 rounded-xl overflow-hidden shadow-xs hover:shadow-md hover:border-blue-400 transition-all duration-200 flex flex-col"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-blue-50 border-b border-blue-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <span className="font-mono text-xs font-semibold text-blue-600 mb-2">
                  STEP {item.step}
                </span>
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
