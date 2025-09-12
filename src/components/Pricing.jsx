import { FaArrowRight, FaCheckCircle } from "react-icons/fa";

const Pricing = () => {
  return (
    <div className="bg-green-900 w-full overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-5">
          <div>
            <small className="text-lg font-normal text-white">Pricing Table</small>
            <h3 className="text-2xl md:text-3xl font-bold text-white">
              My <span className="text-yellow-400"><i>Pricing Model</i></span>
            </h3>
          </div>
          <div className="flex gap-2 items-center">
            <button className="bg-green-900 font-normal text-white py-2 px-5 rounded-3xl flex items-center gap-2 border border-white hover:bg-white hover:text-green-900 transition duration-300">
              Get Started
              <FaArrowRight className="text-3xl text-black bg-white p-2 rounded-full border-green-700 border-2 cursor-pointer" />
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {[
            { title: "Normal", price: "$700", color: "bg-white/20", text: "text-white" },
            { title: "Standard", price: "$2k", color: "bg-yellow-500", text: "text-black" },
            { title: "Premium", price: "$4k", color: "bg-white/20", text: "text-white" },
          ].map((plan, index) => (
            <div
              key={index}
              className={`${plan.color} backdrop-blur-md rounded-lg p-5 hover:scale-105 transition duration-300 w-full`}
            >
              <div className="bg-green-800 flex flex-col gap-1 p-5 rounded-2xl">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-white">{plan.title}</h4>
                  <FaArrowRight className="bg-yellow-500 p-2 rounded-full w-8 h-8 text-white" />
                </div>
                <p className="text-2xl font-bold text-yellow-500">
                  {plan.price}
                  <span className="text-white text-sm">/Task</span>
                </p>
              </div>
              <div className="mt-4">
                <ul className={`list-none p-0 flex flex-col gap-3 ${plan.text}`}>
                  {[
                    "Responsive Design",
                    "Fast Performance",
                    "Easy Integration",
                    "Custom Features",
                    "Ongoing Support",
                    "Scalable Solutions",
                  ].map((feature, i) => (
                    <li key={i} className="flex gap-2 items-center">
                      <FaCheckCircle className={plan.text.includes("black") ? "text-green-900" : "text-yellow-500"} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pricing;



// import { FaArrowRight, FaCheckCircle } from "react-icons/fa"

// const Pricing = () => {
//     return (
//        <div className="bg-green-900"> 
//           <div className="w-[85%] ml-32 p-10">
//                <div className="flex justify-between ">
//                         <div>
//                              <small className="text-lg font-normal text-white">Pricing Table</small>
//                              <h3 className="text-3xl font-bold text-white">My{" "}<span className="text-yellow-400 text-3xl"><i>Pricing Model</i></span></h3>
//                          </div>    
//                          <div className="flex gap-2 items-center">
//                              <button
//                              className="bg-green-900 font-normal text-white py-2 px-5 rounded-3xl flex items-center gap-2"
//                              >
//                              Get Started
                            
//                              <FaArrowRight className="text-4xl text-black bg-white p-2 rounded-full border-green-700 border-2 cursor-pointer"/>
//                              </button>
//                          </div>
//                      </div>
//                 <div>
//               <div className="flex flex-col justify-center items-center">     
//                <div className="grid grid-cols-3 gap-5 m-10">
//                 {/* First Pricing card */}
//                  <div className="bg-white/20 backdrop-blur-md rounded-lg p-5 w-72">
//                     <div className="bg-green-800 flex flex-col gap-1 p-5 rounded-2xl">
//                         <div className="flex justify-between">
//                             <h4 className="font-bold text-white">Normal</h4>
//                             <FaArrowRight className="bg-yellow-500 p-2 rounded-full w-8 h-8"/>
//                         </div>
//                         <p className="text-2xl font-bold text-yellow-500">$700<span className="text-white text-sm">/Task</span></p>
//                     </div>
//                     <div className="m-2">
//                         <ul className="list-none p-0 flex flex-col gap-4 text-white">
//                             <li className="flex gap-2 items-center">
//                                 <FaCheckCircle className="text-yellow-500" />
//                                 Responsive Design
//                             </li>
//                             <li className="flex gap-2 items-center">
//                                 <FaCheckCircle className="text-yellow-500" />
//                                 Fast Performance
//                             </li>
//                             <li className="flex gap-2 items-center">
//                                 <FaCheckCircle className="text-yellow-500" />
//                                 Easy Integration
//                             </li>
//                               <li className="flex gap-2 items-center">
//                                 <FaCheckCircle className="text-yellow-500" />
//                                 Responsive Design
//                             </li>
//                             <li className="flex gap-2 items-center">
//                                 <FaCheckCircle className="text-yellow-500" />
//                                 Fast Performance
//                             </li>
//                             <li className="flex gap-2 items-center">
//                                 <FaCheckCircle className="text-yellow-500" />
//                                 Easy Integration
//                             </li>
//                         </ul> 
//                     </div>      
//                  </div>
//                 {/* First Second card */}
//                 <div className="bg-yellow-500 rounded-lg p-5 w-72">
//                     <div className="bg-green-800 flex flex-col gap-1 p-5 rounded-2xl">
//                         <div className="flex justify-between">
//                             <h4 className="font-bold text-white">Standard</h4>
//                             <FaArrowRight className="bg-yellow-500 p-2 rounded-full w-8 h-8"/>
//                         </div>
//                         <p className="text-2xl font-bold text-yellow-500">$2k<span className="text-white text-sm">/Task</span></p>
//                     </div>
//                     <div className="m-2">
//                         <ul className="list-none p-0 flex flex-col gap-4 text-black">
//                             <li className="flex gap-2 items-center">
//                                 <FaCheckCircle className="text-green-900"/>
//                                 Responsive Design
//                             </li>
//                             <li className="flex gap-2 items-center">
//                                 <FaCheckCircle className="text-green-900"/>
//                                 Fast Performance
//                             </li>
//                             <li className="flex gap-2 items-center">
//                                 <FaCheckCircle className="text-green-900"/>
//                                 Easy Integration
//                             </li>
//                               <li className="flex gap-2 items-center">
//                                 <FaCheckCircle className="text-green-900"/>
//                                 Responsive Design
//                             </li>
//                             <li className="flex gap-2 items-center">
//                                 <FaCheckCircle className="text-green-900" />
//                                 Fast Performance
//                             </li>
//                             <li className="flex gap-2 items-center">
//                                 <FaCheckCircle className="text-green-900"/>
//                                 Easy Integration
//                             </li>
//                         </ul> 
//                     </div>      
//                  </div>
                
//                  {/* Three Pricing card */}
//                  <div className="bg-white/20 backdrop-blur-md rounded-lg p-5 w-72">
//                     <div className="bg-green-800 flex flex-col gap-1 p-5 rounded-2xl">
//                         <div className="flex justify-between">
//                             <h4 className="font-bold text-white">Premium</h4>
//                             <FaArrowRight className="bg-yellow-500 p-2 rounded-full w-8 h-8"/>
//                         </div>
//                         <p className="text-2xl font-bold text-yellow-500">$4k<span className="text-white text-sm">/Task</span></p>
//                     </div>
//                     <div className="m-2">
//                         <ul className="list-none p-0 flex flex-col gap-4 text-white">
//                             <li className="flex gap-2 items-center">
//                                 <FaCheckCircle className="text-yellow-500" />
//                                 Responsive Design
//                             </li>
//                             <li className="flex gap-2 items-center">
//                                 <FaCheckCircle className="text-yellow-500" />
//                                 Fast Performance
//                             </li>
//                             <li className="flex gap-2 items-center">
//                                 <FaCheckCircle className="text-yellow-500" />
//                                 Easy Integration
//                             </li>
//                               <li className="flex gap-2 items-center">
//                                 <FaCheckCircle className="text-yellow-500" />
//                                 Responsive Design
//                             </li>
//                             <li className="flex gap-2 items-center">
//                                 <FaCheckCircle className="text-yellow-500" />
//                                 Fast Performance
//                             </li>
//                             <li className="flex gap-2 items-center">
//                                 <FaCheckCircle className="text-yellow-500" />
//                                 Easy Integration
//                             </li>
//                         </ul> 
//                     </div>      
//                  </div>
//                </div>
//             </div>
//             </div> 
//           </div>
//        </div>
//     )
// }

// export default Pricing