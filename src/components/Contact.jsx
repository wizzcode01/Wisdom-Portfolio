import { FaPhoneAlt, FaMapMarker, FaEnvelope } from "react-icons/fa"

const Contact = () => {
    return (
       <>
         <div className="w-[85%] ml-32 m-10">
            <div>
                <div className="max-w-80 flex flex-col gap-3">
                    <small className="text-lg font-semibold text-gray-700">Contact Us</small>
                    <h1 className="text-black text-4xl font-bold">Let's Talk for<span className="text-yellow-500">{" "}Your Next Projects</span></h1>
                    <p className="text-gray-700">Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio nostrum deleniti ipsam enim, asperiores odit!</p>

                    <div className="flex flex-col gap-4 text-gray-700 ">
                            <div className="flex gap-2 ">
                            <FaPhoneAlt className="text-green-900 text-3xl bg-yellow-500 p-2 rounded-full"/> <p>+234 9160216837</p>
                            </div>
                            <div className="flex gap-2">
                            <FaEnvelope className="text-green-900 text-3xl bg-yellow-500 p-2 rounded-full"/> <p>dicksonwisdom005@gmail.com</p>
                            </div>
                            <div className="flex gap-2">
                            <FaMapMarker className="text-green-900 text-3xl bg-yellow-500 p-2 rounded-full"/><p> No. 23 Uyo, Akwa Ibom State. Nigeria</p>
                            </div>
                    </div>
                </div>
            </div>
         </div>
       </>
    )
}

export default Contact