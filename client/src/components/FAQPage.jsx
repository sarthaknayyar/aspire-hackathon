import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = {
  general: [
    {
      question:
        "What are the contact details of the Department of Administrative Reforms and Public Grievances?",
      answer:
        "The contact details for the Department of Administrative Reforms and Public Grievances can be found on their official website or through the centralized grievance portal.",
    },
    {
      question: "Where can the grievances be sent?",
      answer:
        "Grievances can be sent through the Centralized Public Grievance Redress and Monitoring System (CPGRAMS) online portal.",
    },
  ],
  submission: [
    {
      question: "How do I lodge the grievance?",
      answer:
        "You can lodge your grievance through the CPGRAMS portal by filling in the required details and attaching supporting documents, if any.",
    },
    {
      question: "What happens when I lodge the grievance?",
      answer:
        "After lodging a grievance, it is forwarded to the relevant department for resolution. You will receive updates on the status through the portal.",
    },
  ],
  tracking: [
    {
      question: "How do I track my grievance?",
      answer:
        "You can track your grievance by logging into the CPGRAMS portal and entering your grievance ID in the 'Track Grievance' section.",
    },
    {
      question:
        "What happens to the grievances? How are the grievances dealt with in Central Ministries/Departments?",
      answer:
        "Grievances are examined and forwarded to the concerned Ministries/Departments for resolution. Regular updates are provided on the portal.",
    },
  ],
  redressal: [
    {
      question:
        "After redress, can the grievance be reopened for further correspondence about it having been closed without details, etc.?",
      answer:
        "Yes, if a grievance has been closed without proper resolution or details, it can be reopened by contacting the concerned department or using the portal.",
    },
    {
      question:
        "What are the contact details of the Nodal Officers of Public Grievances in Ministries/Departments?",
      answer:
        "The contact details of the Nodal Officers can be found on the official website of the Department of Administrative Reforms and Public Grievances.",
    },
    {
      question: "What is the system of granting personal hearing on grievances?",
      answer:
        "A personal hearing can be granted if deemed necessary by the concerned department or officer handling the grievance.",
    },
    {
      question:
        "What are the types of grievances which are not taken up for redress by the Department?",
      answer:
        "Grievances related to sub-judice matters, personal disputes, RTI matters, and policy decisions are not typically taken up for redress by the Department.",
    },
  ],
  rolesAndTimeframes: [
    {
      question:
        "What is the role of the Department of Administrative Reforms and Public Grievances (DARPG) with reference to the grievances concerning Central Ministries/Departments/Organizations?",
      answer:
        "The DARPG oversees grievance redress mechanisms and ensures that grievances directed to Central Ministries/Departments are addressed promptly.",
    },
    {
      question:
        "What is the role of the Department of Administrative Reforms and Public Grievances (DARPG) with reference to the grievances concerning State Government?",
      answer:
        "For grievances concerning State Governments, the DARPG facilitates communication and ensures the grievance is forwarded to the respective State for redress.",
    },
    {
      question: "What is the time limit for redress of grievance?",
      answer:
        "The time limit for redress of grievances varies but is generally within 30 days of receipt.",
    },
  ],
  escalation: [
    {
      question:
        "What action can be taken by me in case of non-redress of my grievance within the prescribed time?",
      answer:
        "In such cases, you can escalate the grievance to higher authorities or file an appeal through the CPGRAMS portal.",
    },
    {
      question:
        "What can a citizen do if he is not satisfied with the redressal of his grievance?",
      answer:
        "If unsatisfied, a citizen can request a review or escalate the grievance to the grievance officer's supervisor or higher authorities.",
    },
  ],
};

const categoryLabels = {
  general: "General",
  submission: "Submission",
  tracking: "Tracking",
  redressal: "Redressal",
  rolesAndTimeframes: "Roles & Timeframes",
  escalation: "Escalation",
};

const FAQPage = () => {
  const [activeTab, setActiveTab] = useState("general");
  const [openQuestion, setOpenQuestion] = useState(0);

  const handleTabChange = (category) => {
    setActiveTab(category);
    setOpenQuestion(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 mb-2">
            Knowledge Base
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-gray-600 text-base mt-2 max-w-2xl">
            Clear answers about grievance submission, department routing,
            resolution timelines, and escalation procedures.
          </p>
        </div>

        <div className="bg-white border border-indigo-200/70 rounded-xl shadow-sm p-5 sm:p-8">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 pb-6 mb-6 border-b border-gray-200">
            {Object.keys(faqs).map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => handleTabChange(category)}
                className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer border ${
                  activeTab === category
                    ? "bg-indigo-600 border-indigo-600 text-white"
                    : "bg-white border-gray-300 text-gray-700 hover:bg-indigo-50 hover:border-indigo-300"
                }`}
              >
                {categoryLabels[category]}
              </button>
            ))}
          </div>

          {/* Accordion List */}
          <div className="divide-y divide-gray-200">
            {faqs[activeTab].map((faq, index) => {
              const isOpen = openQuestion === index;
              return (
                <div key={index} className="py-1">
                  <button
                    type="button"
                    onClick={() => setOpenQuestion(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className={`w-full text-left flex justify-between items-start gap-4 px-4 py-4 rounded-lg transition-colors cursor-pointer ${
                      isOpen
                        ? "bg-indigo-50 text-indigo-950"
                        : "bg-white text-gray-800 hover:bg-gray-50"
                    }`}
                  >
                    <span className="text-sm sm:text-base font-semibold leading-snug">
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 mt-0.5 text-indigo-600 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 pt-2 text-sm text-gray-700 leading-relaxed bg-indigo-50/50 rounded-b-lg">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQPage;
