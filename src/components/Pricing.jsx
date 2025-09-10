import { FaArrowRight, FaCheckCircle } from "react-icons/fa"

const Pricing = () => {
    return (
       <div className="bg-green-900"> 
          <div className="w-[85%] ml-32 p-10">
               <div className="flex justify-between ">
                        <div>
                             <small className="text-lg font-normal text-white">Pricing Table</small>
                             <h3 className="text-3xl font-bold text-white">My{" "}<span className="text-yellow-400 text-3xl"><i>Pricing Model</i></span></h3>
                         </div>    
                         <div className="flex gap-2 items-center">
                             <button
                             className="bg-green-900 font-normal text-white py-2 px-5 rounded-3xl flex items-center gap-2"
                             >
                             Get Started
                            
                             <FaArrowRight className="text-4xl text-black bg-white p-2 rounded-full border-green-700 border-2 cursor-pointer"/>
                             </button>
                         </div>
                     </div>
                <div>
              <div className="flex flex-col justify-center items-center">     
               <div className="grid grid-cols-3 gap-5 m-10">
                {/* First Pricing card */}
                 <div className="bg-white/20 backdrop-blur-md rounded-lg p-5 w-72">
                    <div className="bg-green-800 flex flex-col gap-1 p-5 rounded-2xl">
                        <div className="flex justify-between">
                            <h4 className="font-bold text-white">Normal</h4>
                            <FaArrowRight className="bg-yellow-500 p-2 rounded-full w-8 h-8"/>
                        </div>
                        <p className="text-2xl font-bold text-yellow-500">$700<span className="text-white text-sm">/Task</span></p>
                    </div>
                    <div className="m-2">
                        <ul className="list-none p-0 flex flex-col gap-4 text-white">
                            <li className="flex gap-2 items-center">
                                <FaCheckCircle className="text-yellow-500" />
                                Responsive Design
                            </li>
                            <li className="flex gap-2 items-center">
                                <FaCheckCircle className="text-yellow-500" />
                                Fast Performance
                            </li>
                            <li className="flex gap-2 items-center">
                                <FaCheckCircle className="text-yellow-500" />
                                Easy Integration
                            </li>
                              <li className="flex gap-2 items-center">
                                <FaCheckCircle className="text-yellow-500" />
                                Responsive Design
                            </li>
                            <li className="flex gap-2 items-center">
                                <FaCheckCircle className="text-yellow-500" />
                                Fast Performance
                            </li>
                            <li className="flex gap-2 items-center">
                                <FaCheckCircle className="text-yellow-500" />
                                Easy Integration
                            </li>
                        </ul> 
                    </div>      
                 </div>
                {/* First Second card */}
                <div className="bg-yellow-500 rounded-lg p-5 w-72">
                    <div className="bg-green-800 flex flex-col gap-1 p-5 rounded-2xl">
                        <div className="flex justify-between">
                            <h4 className="font-bold text-white">Standard</h4>
                            <FaArrowRight className="bg-yellow-500 p-2 rounded-full w-8 h-8"/>
                        </div>
                        <p className="text-2xl font-bold text-yellow-500">$2k<span className="text-white text-sm">/Task</span></p>
                    </div>
                    <div className="m-2">
                        <ul className="list-none p-0 flex flex-col gap-4 text-black">
                            <li className="flex gap-2 items-center">
                                <FaCheckCircle className="text-green-900"/>
                                Responsive Design
                            </li>
                            <li className="flex gap-2 items-center">
                                <FaCheckCircle className="text-green-900"/>
                                Fast Performance
                            </li>
                            <li className="flex gap-2 items-center">
                                <FaCheckCircle className="text-green-900"/>
                                Easy Integration
                            </li>
                              <li className="flex gap-2 items-center">
                                <FaCheckCircle className="text-green-900"/>
                                Responsive Design
                            </li>
                            <li className="flex gap-2 items-center">
                                <FaCheckCircle className="text-green-900" />
                                Fast Performance
                            </li>
                            <li className="flex gap-2 items-center">
                                <FaCheckCircle className="text-green-900"/>
                                Easy Integration
                            </li>
                        </ul> 
                    </div>      
                 </div>
                
                 {/* Three Pricing card */}
                 <div className="bg-white/20 backdrop-blur-md rounded-lg p-5 w-72">
                    <div className="bg-green-800 flex flex-col gap-1 p-5 rounded-2xl">
                        <div className="flex justify-between">
                            <h4 className="font-bold text-white">Premium</h4>
                            <FaArrowRight className="bg-yellow-500 p-2 rounded-full w-8 h-8"/>
                        </div>
                        <p className="text-2xl font-bold text-yellow-500">$4k<span className="text-white text-sm">/Task</span></p>
                    </div>
                    <div className="m-2">
                        <ul className="list-none p-0 flex flex-col gap-4 text-white">
                            <li className="flex gap-2 items-center">
                                <FaCheckCircle className="text-yellow-500" />
                                Responsive Design
                            </li>
                            <li className="flex gap-2 items-center">
                                <FaCheckCircle className="text-yellow-500" />
                                Fast Performance
                            </li>
                            <li className="flex gap-2 items-center">
                                <FaCheckCircle className="text-yellow-500" />
                                Easy Integration
                            </li>
                              <li className="flex gap-2 items-center">
                                <FaCheckCircle className="text-yellow-500" />
                                Responsive Design
                            </li>
                            <li className="flex gap-2 items-center">
                                <FaCheckCircle className="text-yellow-500" />
                                Fast Performance
                            </li>
                            <li className="flex gap-2 items-center">
                                <FaCheckCircle className="text-yellow-500" />
                                Easy Integration
                            </li>
                        </ul> 
                    </div>      
                 </div>
               </div>
            </div>
            </div> 
          </div>
       </div>
    )
}

export default Pricing