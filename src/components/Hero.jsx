import { motion } from "framer-motion";
import WizzyImage from "../assets/WizzyImg.jpg";
import { ReactTyped } from "react-typed";

const Hero = ({ heroData }) => {
  return (
    <div className="w-full overflow-x-hidden bg-white px-4 sm:px-6 md:px-10 lg:px-20 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-6 max-w-7xl mx-auto">
        {/* Left Section */}
        <div className="flex flex-col items-center lg:items-start gap-3 sm:gap-4 md:gap-5 text-center lg:text-left">
          <small className="text-xs sm:text-sm">
            <i>Hello There</i>
          </small>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight">
            <span>I'm Wisdom Dickson</span><br />
            <ReactTyped
              strings={[
                `A <span class="text-yellow-500 underline decoration-2 decoration-yellow-600">Full-Stack Developer</span>`,
              ]}
              typeSpeed={70}
              backSpeed={50}
              loop
            />
            <br />
            <span>I Build Problem-Solving Solutions</span>
          </h1>

          {/* Paragraph Fade In */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 2 }}
            className="text-xs sm:text-sm md:text-base max-w-[90%] lg:max-w-full"
          >
            {heroData.ptext}
          </motion.p>

          {/* Buttons Animation */}
          <div className="flex gap-2 flex-wrap justify-center lg:justify-start">
            {heroData.button.map((list, id) => (
              <motion.button
                key={id}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1.5 + id * 0.3, duration: 0.5 }}
                whileHover={{ scale: 1.1 }}
                className={`py-2 px-4 sm:py-3 sm:px-5 text-xs sm:text-sm md:text-base transition-all ease-in-out duration-150 rounded-4xl
                  ${
                    id === 0
                      ? "hover:bg-white hover:text-green-900 hover:border-green-900 hover:border-2 text-white bg-green-900 hover:font-bold"
                      : "bg-white text-green-900 border-2 border-green-900 hover:bg-green-900 hover:text-white hover:font-bold"
                  }`}
              >
                {list}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Right Section: Image Zoom In */}
        <motion.figure
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72 lg:w-96 lg:h-96 mx-auto lg:mx-0"
        >
          <img
            src={WizzyImage}
            className="w-full h-full object-cover rounded-full shadow-lg"
          />
        </motion.figure>
      </div>
    </div>
  );
};

export default Hero;
