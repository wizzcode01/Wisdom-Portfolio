import { FaGraduationCap, FaBriefcase } from "react-icons/fa";

const Education = () => {
    return (
       <div className="w-full flex flex-col justify-center items-center p-10">
          <div className="flex flex-col justify-center items-center m-5">
             <h4 className="font-semibold text-[24px]">Education & Work</h4>
             <h1 className="text-4xl font-bold">My <span className="text-yellow-500 text-4xl font-bold">Academic {" "}</span>and
             {" "} <span className="text-4xl font-bold text-yellow-500">Professional </span> Journey</h1>
          </div>

          <div className="grid grid-cols-2 gap-4 ">
            <div className="flex flex-col p-10 bg-gray-200 rounded-lg">
               <div className="flex gap-2 items-center">
                 <FaGraduationCap className="text-green-900 bg-yellow-500 p-2 text-4xl rounded-full"/>
                 <h1 className="text-3xl font-bold">Education</h1>
               </div> 
               <div>
                <small>2022 - 2026</small>
                <h2>Southern Delta University</h2>
                <p>Software Engineering</p>
               </div>
            </div>

            <div className="flex flex-col p-10 bg-gray-200 gap-4 rounded-lg">
               <div className="flex gap-2 items-center">
                 <FaBriefcase className="text-green-900 bg-yellow-500 p-2 text-4xl rounded-full"/>
                 <h1 className="text-3xl font-bold">Work Experience</h1>
               </div> 
               <div>
                    <small>2024 - date</small>
                    <h2 className="font-bold text-[17px]">Dala Innovation</h2>
                    <p>Software Engineer (Backend Engineer)</p>
               </div>
               <div>
                 <small>2025 - date</small>
                 <h2 className="font-bold text-[17px]">Netisens ICT</h2>
                 <p>Web Development tutor</p>
               </div>
                <div>
                 <small>2025 - date</small>
                 <h2 className="font-bold text-[17px]">Petals Solution</h2>
                 <p>Web Developer</p>
               </div>
            </div>
          </div>
       </div>
    )
}

export default Education