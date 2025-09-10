import { Link } from "react-router-dom"

const Navbar = () => {
    return (
        <div className="flex justify-center items-center">
             <nav className=" w-[85%] h-16 m-10 bg-green-900 rounded-3xl">
            {/* sites links */}
            <div className="flex justify-evenly items-center h-full">
                  {/* sites logo */}
               <div className=" flex gap-52">
                    <span className="text-white font-bold text-lg">Wiedic</span>
                
                    {/* Desktop links */}
                    <div className="flex justify-center items-center gap-5 text-white font-semibold cursor-pointer">
                        <a to="/" className="hover:text-gray-100 transition-all duration-500 ease-in-out text-[16px] text-amber-500">Home</a>
                        <a to="/admin-dashboard" className="hover:text-gray-100 transition-all duration-500 ease-in-out text-[16px]">Services</a>
                        <a to="/" className="hover:text-gray-100 transition-all duration-500 ease-in-out text-[16px]">About</a>
                        <a to="/AdminLogin" className=" hover:text-gray-100 transition-all duration-500 ease-in-out text-[16px]">Projects</a>
                        <a to="/AdminLogin" className=" hover:text-gray-100 transition-all duration-500 ease-in-out text-[16px]">Testimonials</a>
                        
                    </div>
                    <button to="/login" className=" text-sm bg-white font-bold text-green-900 px-4 py-2 rounded-3xl
                    hover:bg-green-900 hover:border-2 hover:border-amber-500 hover:text-white transition-all duration-500 ease-in-out cursor-pointer">Contact Me</button>
               </div>     
            </div>
          </nav>
        </div>
    )
}

export default Navbar