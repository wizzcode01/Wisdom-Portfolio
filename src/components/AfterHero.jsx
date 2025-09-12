import { motion } from "framer-motion";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const AfterHero = ({ cardData }) => {
  return (
    <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10 py-10 lg:py-16 max-w-7xl mx-auto overflow-x-hidden">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between gap-4 text-center lg:text-left">
        <div>
          <small className="text-sm sm:text-base md:text-lg">services</small>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold">
            <span className="text-yellow-400">Services</span> I Provide
          </h3>
        </div>
        <div className="flex gap-2 items-center justify-center lg:justify-end">
          <button className="bg-green-900 text-white py-2 px-4 sm:px-5 rounded-3xl text-sm sm:text-base">
            View All Services
          </button>
          <FaArrowRight className="text-2xl sm:text-3xl md:text-4xl bg-white p-2 rounded-full border-green-700 border-2 cursor-pointer" />
        </div>
      </div>

      {/* Cards */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {cardData.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ delay: index * 0.3, duration: 0.6, ease: "easeOut" }}
            whileHover={{ scale: 1.05 }}
            className="flex flex-col gap-3 bg-gray-200 p-5 rounded-lg shadow-md hover:shadow-xl transition duration-300"
          >
            <div className="text-green-900 bg-white rounded-full p-3 text-3xl">
              {item.icon}
            </div>
            <h1 className="font-bold text-base sm:text-lg md:text-xl">{item.title}</h1>
            <p className="text-sm sm:text-base">{item.content}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AfterHero;
