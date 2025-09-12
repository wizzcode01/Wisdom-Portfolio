import { FaGraduationCap, FaBriefcase } from "react-icons/fa";
import { motion } from "framer-motion";

const Education = () => {
  return (
    <div className="w-full flex flex-col justify-center items-center p-5 md:p-10 bg-white">
      {/* Section Header */}
      <div className="flex flex-col justify-center items-center mb-10 text-center px-4">
        <h4 className="font-semibold text-lg md:text-2xl text-green-900">
          Education & Work
        </h4>
        <h1 className="text-2xl md:text-4xl font-bold leading-snug">
          My{" "}
          <span className="text-yellow-500 font-bold">Academic </span> and{" "}
          <span className="text-yellow-500 font-bold">Professional </span> Journey
        </h1>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl px-4">
        {/* Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col p-6 md:p-10 bg-gray-100 rounded-xl shadow-md hover:shadow-lg transition duration-300"
        >
          <div className="flex gap-3 items-center mb-4">
            <FaGraduationCap className="text-green-900 bg-yellow-500 p-2 text-4xl rounded-full" />
            <h1 className="text-xl md:text-3xl font-bold">Education</h1>
          </div>
          <div className="space-y-3 text-gray-700">
            <div>
              <small className="block text-gray-500">2022 - 2026</small>
              <h2 className="font-bold text-lg">Southern Delta University</h2>
              <p>Software Engineering</p>
            </div>
          </div>
        </motion.div>

        {/* Work Experience Card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col p-6 md:p-10 bg-gray-100 rounded-xl shadow-md hover:shadow-lg transition duration-300"
        >
          <div className="flex gap-3 items-center mb-4">
            <FaBriefcase className="text-green-900 bg-yellow-500 p-2 text-4xl rounded-full" />
            <h1 className="text-xl md:text-3xl font-bold">Work Experience</h1>
          </div>
          <div className="space-y-3 text-gray-700">
            <div>
              <small className="block text-gray-500">2024 - date</small>
              <h2 className="font-bold text-lg">Dala Innovation</h2>
              <p>Software Engineer (Backend Engineer)</p>
            </div>
            <div>
              <small className="block text-gray-500">2025 - date</small>
              <h2 className="font-bold text-lg">Netisens ICT</h2>
              <p>Web Development Tutor</p>
            </div>
            <div>
              <small className="block text-gray-500">2025 - date</small>
              <h2 className="font-bold text-lg">Petals Solution</h2>
              <p>Web Developer</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Education;
