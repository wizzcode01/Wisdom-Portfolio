import { FaArrowRight } from "react-icons/fa"

const Project = ({projects}) => {
   return (
    <div className="bg-gray-200">
       <div className="w-[85%] mx-auto">
             <div className="flex justify-between p-10">
                 <div>
                     <small className="">My Portfolio</small>
                     <h3 className="text-3xl font-bold">My Latest{" "}<span className="text-yellow-400 text-3xl"><i>Projects</i></span></h3>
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
        <div className="flex flex-col justify-center items-center m-20">
              <h1 className="text-center text-4xl text-gray-500">A Collection Of Some My Projects</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 justify-center items-center p-5 px-4 max-w-6xl mx-auto">
            {projects.map((data, index) => (
            <div 
            className="flex flex-col md:flex-row gap-4 bg-white rounded-lg shadow-lg p-4 hover:shadow-xl transition-all duration-300 w-full" 
            key={index}>
                    <div className="flex justify-center items-center flex-col gap-4">
                        <figure className="w-96 h-96 flex-shrink-0">
                            <img 
                            src={data.image} 
                            className="w-full h-full object-cover rounded-lg" 
                            />
                          {/* <figcaption className="sr-only">{data.title}</figcaption>*/}  
                        </figure>
                        <div className="flex flex-col gap-2">
                            <h1 className="font-bold text-green-900 text-lg">{data.title}</h1>
                            <p className="text-gray-600">{data.description}</p>
                        </div>                              
                        <button className="flex gap-2 justify-center items-center">
                           visit site  {data.button}
                        </button>
                    </div>
            </div>
            ))}
        </div>    
        </div>     
       </div>  
    </div>         
   )
}

export default Project