import { FaArrowRight, FaCheckCircle } from "react-icons/fa"

const Pricing = () => {
    return (
       <div className="bg-green-900"> 
          <div className="w-[85%] ml-32 m-10">
               <div className="flex justify-between">
                        <div>
                             <small className="text-lg">Pricing Table</small>
                             <h3 className="text-3xl font-bold text-white">My<span className="text-yellow-400 text-3xl">Pricing Model</span></h3>
                         </div>    
                         <div className="flex gap-2 items-center">
                             <button
                             className="bg-green-900 font-normal text-white py-2 px-5 rounded-3xl"
                             >
                             Get Started
                             </button>
                             <FaArrowRight className="text-4xl bg-white p-2 rounded-full border-green-700 border-2 cursor-pointer"/>
                         </div>
                     </div>
                <div>
               <div className="grid grid-cols-3 gap-3">
                {/* First Pricing card */}
                 <div className="bg-transparent rounded-lg">
                    <div className="bg-green-800 flex flex-col gap-1">
                        <div className="flex justify-between">
                            <h4>Normal</h4>
                            <FaArrowRight className="bg-yellow-500"/>
                        </div>
                        <p>$700<span>/Task</span></p>
                    </div>
                    <div>
                        <ul className="list-none p-0">
                            <li className="flex gap-2">
                                <FaCheckCircle className="text-yellow-500" />
                                Responsive Design
                            </li>
                            <li className="flex gap-2">
                                <FaCheckCircle className="text-yellow-500" />
                                Fast Performance
                            </li>
                            <li className="flex gap-2">
                                <FaCheckCircle className="text-yellow-500" />
                                Easy Integration
                            </li>
                              <li className="flex gap-2">
                                <FaCheckCircle className="text-yellow-500" />
                                Responsive Design
                            </li>
                            <li className="flex gap-2">
                                <FaCheckCircle className="text-yellow-500" />
                                Fast Performance
                            </li>
                            <li className="flex gap-2">
                                <FaCheckCircle className="text-yellow-500" />
                                Easy Integration
                            </li>
                        </ul> 
                    </div>      
                 </div>
                {/* First Second card */}
                 <div className="bg-yellow-500 rounded-lg">
                    <div className="bg-green-800 flex flex-col gap-1">
                        <div className="flex justify-between">
                            <h4>Standard</h4>
                            <FaArrowRight className="bg-yellow-500"/>
                        </div>
                        <p>$2k<span>/Task</span></p>
                    </div>
                    <div>
                        <ul className="list-none p-0">
                            <li className="flex gap-2">
                                <FaCheckCircle className="text-green-900" />
                                Responsive Design
                            </li>
                            <li className="flex gap-2">
                                <FaCheckCircle className="text-green-900" />
                                Fast Performance
                            </li>
                            <li className="flex gap-2">
                                <FaCheckCircle className="text-green-900" />
                                Easy Integration
                            </li>
                              <li className="flex gap-2">
                                <FaCheckCircle className="text-green-900" />
                                Responsive Design
                            </li>
                            <li className="flex gap-2">
                                <FaCheckCircle className="text-green-900" />
                                Fast Performance
                            </li>
                            <li className="flex gap-2">
                                <FaCheckCircle className="text-green-900" />
                                Easy Integration
                            </li>
                        </ul> 
                    </div>      
                 </div>
                    {/* Third Pricing card */}
                 <div className="bg-transparent rounded-lg">
                    <div className="bg-green-800 flex flex-col gap-1">
                        <div className="flex justify-between">
                            <h4>Premium</h4>
                            <FaArrowRight className="bg-yellow-500"/>
                        </div>
                        <p>$4k<span>/Task</span></p>
                    </div>
                    <div>
                        <ul className="list-none p-0">
                            <li className="flex gap-2">
                                <FaCheckCircle className="text-yellow-500" />
                                Responsive Design
                            </li>
                            <li className="flex gap-2">
                                <FaCheckCircle className="text-yellow-500" />
                                Fast Performance
                            </li>
                            <li className="flex gap-2">
                                <FaCheckCircle className="text-yellow-500" />
                                Easy Integration
                            </li>
                              <li className="flex gap-2">
                                <FaCheckCircle className="text-yellow-500" />
                                Responsive Design
                            </li>
                            <li className="flex gap-2">
                                <FaCheckCircle className="text-yellow-500" />
                                Fast Performance
                            </li>
                            <li className="flex gap-2">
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
    )
}

export default Pricing