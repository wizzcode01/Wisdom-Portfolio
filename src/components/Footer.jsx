import { FaArrowRight } from "react-icons/fa"

const Footer = () => {
    return (
    <div className="w-[100%]">   
    <div className="w-[85%] ml-32 m-10 mt-32">
        <div className="flex justify-between">
            <div>
                <h1 className="text-3xl font-bold">Let's {" "}<span className="text-yellow-400 text-3xl">Connect</span>{" "}there</h1>
            </div>    
            <div className="flex gap-2 items-center">
                <button
                className="bg-green-900 font-normal text-white py-2 px-5 rounded-3xl"
                >
                View All Services
                </button>
                <FaArrowRight className="text-4xl bg-white p-2 rounded-full border-green-700 border-2 cursor-pointer"/>
            </div>
        </div>
        <hr className="mt-10 text-gray-400"/>
        <div className="flex justify-center gap-20 mt-10">
            <div className="flex justify-center flex-col gap-4 w-72 mb-16">
                <h1 className="text-3xl font-bold text-green-900">Wiedic</h1>
                <p className="text-gray-500 text-sm">Lorem, ipsum dolor sit amet consectetur adipisdivicing elit. Qui praesentium fugiat voluptates, incidunt commodi ea.</p>
                 <div className="flex gap-2">

                 </div>
            </div>
            <div className="flex flex-col justify-center gap-5 text-gray-500">
                <h1 className="text-yellow-500 font-bold text-lg">Navigation</h1>
                <h5 className="text-sm">Home</h5>
                <h5 className="text-sm">Services</h5>
                <h5 className="text-sm">About</h5>
                <h5 className="text-sm">Projects</h5>
            </div>
            <div className="flex flex-col justify-center gap-5 text-gray-500">
                <h1 className="text-yellow-500 font-bold text-lg">Contact</h1>
                <h5 className="text-sm">+234 9160216837</h5>
                <h5 className="text-sm">dicksonwisdom005@gmail.com</h5>
                <h5 className="text-sm">https://wisdomPortfolio.vercel.app</h5>
                <h5 className="text-sm">Waterboard Uyo, Akwa Ibom State.</h5>
            </div> 
             <div className="flex flex-col justify-center gap-5 mb-20">
                <h1 className="text-yellow-500 font-bold">Get the latest information</h1>
                  <div className="flex justify-center items-center gap-4">
                    <input
                        type="text"
                        placeholder="email address"
                        className="w-full p-3 border border-gray-300 bg-gray-100  rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400 text-gray-700"
                        />
                        <FaArrowRight className="text-4xl bg-white p-2 rounded-full border-green-700 border-2 cursor-pointer"/>
                    </div>
                    
            </div>
        </div>
       
    </div>
     <div className="bg-green-900 p-5 flex justify-center items-center "> 
          <h1 className="font-normal text-white mt-3">Copyright @2025 <span className="text-yellow-500 font-bold ">Wiedic</span>{" "}
            All Right Reserved </h1>  
        </div>
    </div>     
    )
}

export default Footer