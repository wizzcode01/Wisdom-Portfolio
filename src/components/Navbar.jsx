import { Link } from "react-router-dom"
import { motion } from "framer-motion";

const Navbar = () => {
    return (
        <div className="flex justify-center items-center">
              <motion.nav
                initial={{ y: -100, opacity: 0 }}   // Start above the page & hidden
                animate={{ y: 0, opacity: 1 }}      // Move to normal position & visible
                transition={{ duration: 1, ease: "easeOut" }} // Smooth animation
                className="lg:w-[85%] w-full h-16 m-4 sm:m-6 md:m-8 lg:m-10  bg-green-900 rounded-3xl"
            >
            <div className="flex justify-evenly items-center h-full">
               <div className=" flex lg:gap-52 md:gap-20 sm:gap-10 gap-5 items-center">
                    <span className="text-white font-bold lg:text-lg sm:text-base md:text-lg text-sm">Wiedic</span>
                
                    {/* Desktop links */}
                    <div className="flex justify-center items-center gap-2 sm:gap-3 md:gap-4 lg:gap-5 text-white font-semibold cursor-pointer text-xs sm:text-sm md:text-base">
                        <a to="/" className="hover:text-gray-100 transition-all duration-500 ease-in-out text-amber-500 ">Home</a>
                        <a to="/admin-dashboard" className="hover:text-gray-100 transition-all duration-500 ease-in-out">Services</a>
                        <a to="/" className="hover:text-gray-100 transition-all duration-500 ease-in-out">About</a>
                        <a to="/AdminLogin" className=" hover:text-gray-100 transition-all duration-500 ease-in-out">Projects</a>
                        <a to="/AdminLogin" className=" hover:text-gray-100 transition-all duration-500 ease-in-out">Testimonials</a>
                        
                    </div>
                    <button to="/login" className=" text-sm bg-white font-bold text-green-900  px-2 sm:px-3 md:px-4 py-1 sm:py-1 md:py-2 rounded-3xl
                    hover:bg-green-900 hover:border-2 hover:border-amber-500 hover:text-white transition-all duration-500 ease-in-out cursor-pointer">Contact Me</button>
               </div>     
            </div>
          </motion.nav>
        </div>
    )
}

export default Navbar