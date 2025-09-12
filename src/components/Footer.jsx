import { FaArrowRight } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="w-full">
      <div className="max-w-7xl mx-auto p-4 sm:p-8 mt-20">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0">
          <h1 className="text-2xl sm:text-3xl font-bold text-center md:text-left">
            Let's <span className="text-yellow-400">Connect</span> There
          </h1>
          <div className="flex gap-2 items-center">
            <button className="bg-green-900 text-white py-2 px-5 rounded-3xl">
              View All Services
            </button>
            <FaArrowRight className="text-3xl sm:text-4xl bg-white p-2 rounded-full border-green-700 border-2 cursor-pointer" />
          </div>
        </div>

        <hr className="mt-6 border-gray-300" />

        {/* Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mt-8  md:text-left">
          {/* Column 1 */}
          <div className="flex flex-col gap-4">
            <h1 className="text-2xl font-bold text-green-900">Wiedic</h1>
            <p className="text-gray-500 text-sm">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui
              praesentium fugiat voluptates, incidunt commodi ea.
            </p>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-3 text-gray-500">
            <h1 className="text-yellow-500 font-bold text-lg">Navigation</h1>
            <h5 className="text-sm">Home</h5>
            <h5 className="text-sm">Services</h5>
            <h5 className="text-sm">About</h5>
            <h5 className="text-sm">Projects</h5>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col gap-3 text-gray-500">
            <h1 className="text-yellow-500 font-bold text-lg">Contact</h1>
            <h5 className="text-sm">+234 9160216837</h5>
            <h5 className="text-sm">dicksonwisdom005@gmail.com</h5>
            <h5 className="text-sm">https://wisdomPortfolio.vercel.app</h5>
            <h5 className="text-sm">Waterboard Uyo, Akwa Ibom State.</h5>
          </div>

          {/* Column 4 */}
          <div className="flex flex-col gap-3">
            <h1 className="text-yellow-500 font-bold">Get the latest information</h1>
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="email address"
                className="w-full p-3 border border-gray-300 bg-gray-100 rounded-lg focus:ring-2 focus:ring-gray-400 outline-none"
              />
              <FaArrowRight className="text-3xl sm:text-4xl bg-white p-2 rounded-full border-green-700 border-2 cursor-pointer" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-green-900 p-4 flex justify-center items-center">
        <h1 className="text-sm sm:text-base text-white text-center">
          Copyright @2025{" "}
          <span className="text-yellow-500 font-bold">Wiedic</span> All Rights Reserved
        </h1>
      </div>
    </div>
  );
};

export default Footer;
