import { FaPhoneAlt, FaMapMarker, FaEnvelope, FaArrowRight } from "react-icons/fa"

const Contact = () => {
    return (
       <>
         <div className="w-[85%] ml-32 m-24">
            <div className="grid grid-cols-2">
                <div className="max-w-full flex flex-col gap-5 ml-10">
                    <small className="text-lg font-semibold text-gray-700">Contact Us</small>
                    <h1 className="text-black text-4xl font-bold">Let's Talk for<span className="text-yellow-500">{" "}Your Next Projects</span></h1>
                    <p className="text-gray-700">Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio nostrum deleniti ipsam enim, asperiores odit!</p>

                    <div className="flex flex-col gap-4 text-gray-700 ">
                            <div className="flex gap-2 ">
                            <FaPhoneAlt className="text-green-900 text-4xl bg-yellow-500 p-2 rounded-full"/> <p>+234 9160216837</p>
                            </div>
                            <div className="flex gap-2">
                            <FaEnvelope className="text-green-900 text-4xl bg-yellow-500 p-2 rounded-full"/> <p>dicksonwisdom005@gmail.com</p>
                            </div>
                            <div className="flex gap-2">
                            <FaMapMarker className="text-green-900 text-4xl bg-yellow-500 p-2 rounded-full"/><p> No. 23 Uyo, Akwa Ibom State. Nigeria</p>
                            </div>
                    </div>
                </div>
                {/* contact forms */}
               
                <form className="max-w-full mx-auto p-6">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Column */}
                <div className="flex flex-col gap-4">
                <div>
                    <label className="block text-gray-700 mb-1">Full Name</label>
                    <input
                    type="text"
                    placeholder="Joe Steve"
                    className="w-full p-3 border border-gray-300 bg-gray-100  rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400 text-gray-700"
                    />
                </div>
                <div>
                    <label className="block text-gray-700 mb-1">Email Address</label>
                    <input
                    type="email"
                    placeholder="samuel093@gmail.com"
                    className="w-full p-3 border border-gray-300 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400 text-gray-700"
                    />
                </div>
                </div>

                {/* Right Column */}
                <div className="flex flex-col gap-4">
                <div>
                    <label className="block text-gray-700 mb-1">Phone Number</label>
                    <input
                    type="number"
                    placeholder="Enter phone number"
                    className="w-full p-3 border border-gray-300 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400 text-gray-700"
                    />
                </div>

                <div>
                    <label className="block text-gray-700 mb-1">What Service Do You Need</label>
                    <select
                    id="interest"
                    name="interest"
                    className="w-full p-3 border border-gray-300 bg-gray-100 rounded-lg focus:ring-2 focus:ring-gray-400 focus:outline-none text-gray-700"
                    >
                    <option value=""> Select an option </option>
                    <option value="web-dev">Website Development</option>
                    <option value="web-app">Web Application Development</option>
                    <option value="landing-page">Landing Page</option>
                    <option value="backend-integration">Backend Engineer</option>
                    <option value="database">Database Design & Management</option>
                    <option value="frontend-dev">Frontend Development</option>
                    <option value="contract">Freelance / Contract Work</option>
                    <option value="employment">Hiring You For My Company</option>
                    <option value="devops">DevOps Solutions Engineer</option>
                    <option value="software-engineer">Software Engineerer</option>
                    <option value="system-design">System Design & Architecture Engineer</option>
                    </select>
                </div>
                </div>

                {/* Third Row - Budget & Country */}
                <div className=" gap-4 w-full">
                    <div className="w-full">
                        <label className="block text-gray-700 mb-1">Budget Range (USD)</label>
                        <input
                        type="text"
                        placeholder="e.g., $500 - $2000"
                        className="w-full p-3 border border-gray-300 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400 text-gray-700"
                        />
                    </div>
                    <div className="w-full">
                        <label className="block text-gray-700 mb-1">Country</label>
                        <input
                        type="text"
                        placeholder="e.g., United States"
                        className="w-full p-3 border border-gray-300 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400 text-gray-700"
                        />
                    </div>
                </div>

                {/* Full Width Textarea */}
                <div className="col-span-1 md:col-span-2">
                <textarea
                    name="message"
                    rows={6}
                    placeholder="Type your message here..."
                    className="w-full p-3 border border-gray-400 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500 text-gray-700 resize-none"
                ></textarea>
                </div>
            </div>
             
                <div className="flex mt-3 gap-2 items-center cursor-pointer">
                    <button
                    className="bg-green-900 font-normal text-white py-2 px-5 rounded-3xl flex items-center gap-2"
                    >
                    Submit           
                    <FaArrowRight className="text-4xl text-black bg-white p-2 rounded-full border-green-700 border-2 cursor-pointer"/>
                    </button>
                </div>
            </form>
            </div>
         </div>
       </>
    )
}

export default Contact