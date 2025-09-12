import { FaPhoneAlt, FaMapMarker, FaEnvelope, FaArrowRight } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left Section - Contact Info */}
        <div className="flex flex-col gap-5">
          <small className="text-lg font-semibold text-gray-700">Contact Us</small>
          <h1 className="text-black text-3xl sm:text-4xl font-bold">
            Let's Talk for <span className="text-yellow-500">Your Next Projects</span>
          </h1>
          <p className="text-gray-700">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio nostrum deleniti ipsam enim, asperiores odit!
          </p>

          <div className="flex flex-col gap-4 text-gray-700">
            <div className="flex items-center gap-2">
              <FaPhoneAlt className="text-green-900 text-3xl sm:text-4xl bg-yellow-500 p-2 rounded-full" />
              <p>+234 9160216837</p>
            </div>
            <div className="flex items-center gap-2">
              <FaEnvelope className="text-green-900 text-3xl sm:text-4xl bg-yellow-500 p-2 rounded-full" />
              <p>dicksonwisdom005@gmail.com</p>
            </div>
            <div className="flex items-center gap-2">
              <FaMapMarker className="text-green-900 text-3xl sm:text-4xl bg-yellow-500 p-2 rounded-full" />
              <p>No. 23 Uyo, Akwa Ibom State, Nigeria</p>
            </div>
          </div>
        </div>

        {/* Right Section - Contact Form */}
        <form className="w-full flex flex-col gap-6">
          {/* Two-column fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                placeholder="Joe Steve"
                className="w-full p-3 border border-gray-300 bg-gray-100 rounded-lg focus:ring-2 focus:ring-gray-400 outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-1">Email Address</label>
              <input
                type="email"
                placeholder="samuel093@gmail.com"
                className="w-full p-3 border border-gray-300 bg-gray-100 rounded-lg focus:ring-2 focus:ring-gray-400 outline-none"
              />
            </div>
          </div>

          {/* Second Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 mb-1">Phone Number</label>
              <input
                type="number"
                placeholder="Enter phone number"
                className="w-full p-3 border border-gray-300 bg-gray-100 rounded-lg focus:ring-2 focus:ring-gray-400 outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-1">What Service Do You Need</label>
              <select className="w-full p-3 border border-gray-300 bg-gray-100 rounded-lg focus:ring-2 focus:ring-gray-400 outline-none">
                <option>Select an option</option>
                <option>Website Development</option>
                <option>Web Application Development</option>
                <option>Landing Page</option>
                <option>Backend Engineer</option>
                <option>Database Design & Management</option>
                <option>Frontend Development</option>
                <option>Freelance / Contract Work</option>
                <option>Hiring You For My Company</option>
                <option>DevOps Solutions Engineer</option>
                <option>Software Engineer</option>
                <option>System Design & Architecture Engineer</option>
              </select>
            </div>
          </div>

          {/* Budget & Country */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 mb-1">Budget Range (USD)</label>
              <input
                type="text"
                placeholder="e.g., $500 - $2000"
                className="w-full p-3 border border-gray-300 bg-gray-100 rounded-lg focus:ring-2 focus:ring-gray-400 outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-1">Country</label>
              <input
                type="text"
                placeholder="e.g., United States"
                className="w-full p-3 border border-gray-300 bg-gray-100 rounded-lg focus:ring-2 focus:ring-gray-400 outline-none"
              />
            </div>
          </div>

          {/* Message */}
          <textarea
            rows={5}
            placeholder="Type your message here..."
            className="w-full p-3 border border-gray-400 bg-gray-100 rounded-lg focus:ring-2 focus:ring-gray-500 outline-none resize-none"
          ></textarea>

          {/* Button */}
          <div className="flex items-center gap-2 mt-2">
            <button className="bg-green-900 text-white py-2 px-5 rounded-3xl flex items-center gap-2">
              Submit
              <FaArrowRight className="text-2xl bg-white text-black p-1 rounded-full border-2 border-green-700" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contact;
