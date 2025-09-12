import { motion } from "framer-motion";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import WizzyImage from "../assets/WizzyImg.jpg";

const About = ({ about }) => {
  return (
    <div className="w-full flex justify-center items-center bg-green-900 p-4 sm:p-5">
      <div className="w-full lg:w-[85%] flex justify-center items-center lg:ml-32 lg:m-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 items-center">
          
          {/* Image with Zoom Animation */}
          <motion.figure
            initial={{ scale: 0.5, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: false, amount: 0.3 }}
            className="w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 flex-shrink-0 mx-auto"
          >
            <img
              src={WizzyImage}
              alt="Hero"
              className="w-full h-full object-cover rounded-full border-4 border-yellow-500 shadow-lg"
            />
          </motion.figure>

          {/* Text Section with Slide In */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: false, amount: 0.3 }}
            className="flex gap-4 flex-col mt-6 sm:mt-10 text-center md:text-left"
          >
            <div className="flex justify-center md:justify-start items-center gap-2">
              <FaArrowLeft className="text-sm sm:text-base md:text-lg text-yellow-500" />
              <small className="text-white text-sm sm:text-base md:text-lg">About Me</small>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-snug">
              Who is{" "}
              <span className="text-yellow-500 font-bold text-2xl sm:text-3xl md:text-4xl">
                Wisdom Dickson?
              </span>
            </h1>

            <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit
              nostrum iste libero facere tempore doloremque.
            </p>

            {/* Stats with Staggered Animation */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 mt-4">
              {about.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  viewport={{ once: false, amount: 0.3 }}
                >
                  <h1 className="text-yellow-500 text-base sm:text-xl md:text-2xl">{item.project}</h1>
                  <p className="text-gray-300 text-xs sm:text-sm">{item.text}</p>
                </motion.div>
              ))}
            </div>

            {/* Button with Hover Animation */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex justify-center md:justify-start items-center cursor-pointer gap-2 mt-4 sm:mt-5"
            >
              <button className="py-2 px-4 sm:py-3 sm:px-5 text-white bg-green-900 border-yellow-500 border-2 rounded-lg hover:bg-yellow-500 hover:text-green-900 transition duration-300 text-sm sm:text-base">
                Download CV
              </button>
              <FaArrowRight className="bg-white text-2xl sm:text-3xl rounded-full p-1 sm:p-2" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;
