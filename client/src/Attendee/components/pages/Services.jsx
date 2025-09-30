import React from "react";
import {
  FaUserCog,
  FaBuilding,
  FaCalendarAlt,
  FaChartBar,
  FaBell,
  FaMapMarkedAlt,
} from "react-icons/fa";

const cardData = [
  {
    title: "Admin Dashboard",
    description:
      "Manage events with full analytics, exhibitor approval, and monitoring.",
    icon: <FaUserCog size={48} className="text-amber-500" />,
  },
  {
    title: "Exhibitor Portal",
    description:
      "Booth registration, management system, and direct communication.",
    icon: <FaBuilding size={48} className="text-amber-500" />,
  },
  {
    title: "Attendee Experience",
    description: "Event browsing, schedule management, and networking tools.",
    icon: <FaCalendarAlt size={48} className="text-amber-500" />,
  },
  {
    title: "Analytics & Reporting",
    description: "Real-time insights on engagement and event performance.",
    icon: <FaChartBar size={48} className="text-amber-500" />,
  },
  {
    title: "Real-time Updates",
    description: "Instant notifications for schedules and booth changes.",
    icon: <FaBell size={48} className="text-amber-500" />,
  },
  {
    title: "Floor Plan Management",
    description: "Interactive booth allocation and event space planning.",
    icon: <FaMapMarkedAlt size={48} className="text-amber-500" />,
  },
];

const Services = () => {
  return (
    <section className="py-20 px-6 bg-gray-200 relative overflow-hidden">
      <div className="container mx-auto py-10">
        <h3 className="text-4xl font-bold text-center mb-14">
          Everything You Need to Manage Events
        </h3>

        {/* Responsive Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {cardData.map((card, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-center rounded-2xl p-6 bg-white border border-gray-200 shadow-lg transition-transform duration-300 ease-out hover:-translate-y-3 hover:shadow-2xl w-full h-auto"
            >
              <div className="mb-4 flex items-center justify-center text-5xl">
                {card.icon}
              </div>
              <h4 className="text-xl font-semibold text-center mb-2">
                {card.title}
              </h4>
              <p className="text-base text-center">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
