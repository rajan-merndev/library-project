// src/Components/Services.jsx
import React from "react";
import { FaBook, FaLaptop, FaChalkboardTeacher, FaUsers } from "react-icons/fa";

const services = [
  {
    id: 1,
    icon: <FaBook size={30} className="text-yellow-400" />,
    title: "Borrow Books",
    desc: "Easily borrow physical books from our extensive collection for your reading pleasure.",
  },
  {
    id: 2,
    icon: <FaLaptop size={30} className="text-yellow-400" />,
    title: "E-Books Access",
    desc: "Access thousands of e-books online anytime, anywhere, for your convenience.",
  },
  {
    id: 3,
    icon: <FaChalkboardTeacher size={30} className="text-yellow-400" />,
    title: "Study Material",
    desc: "Get access to guides, notes, and reference materials for academic excellence.",
  },
  {
    id: 4,
    icon: <FaUsers size={30} className="text-yellow-400" />,
    title: "Reading Hall",
    desc: "Quiet and comfortable reading spaces to focus and enjoy your books.",
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="py-20 px-6 bg-gray-50 dark:bg-[#0f0f0f]"
    >
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-extrabold bg-gradient-to-r from-purple-600 to-blue-500 text-transparent bg-clip-text">
          📖 Our Library Services
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mt-4">
          Explore our features designed to make your learning easy and fun.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {services.map(service => (
          <div
            key={service.id}
            className="bg-white dark:bg-[#111] p-6 rounded-xl shadow-md hover:shadow-xl transition cursor-pointer text-center"
          >
            <div className="mb-4 flex justify-center">{service.icon}</div>
            <h3 className="text-xl font-semibold dark:text-white mb-2">{service.title}</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
