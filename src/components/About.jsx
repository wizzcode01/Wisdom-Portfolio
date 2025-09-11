import { FaArrowLeft, FaArrowRight } from "react-icons/fa"
import WizzyImage from "../assets/WizzyImg.jpg"

const About = ({about}) => {
    return (
        <div className="w-full flex justify-center items-center bg-green-900 p-5">
            <div className="w-[85%] flex justify-center items-center ml-32 m-10" >
            <div className="grid grid-cols-2">
                <div className="">
                    <figure className="w-96 h-96 flex-shrink-0">
                        <img
                            src={WizzyImage}
                            alt="Hero"
                            className="w-full h-full object-cover rounded-full border-4 border-green-900"
                        />
                    </figure>

                </div>
                <div className="flex gap-4 flex-col mt-10">
                    <div className="flex items-center gap-2">
                        <FaArrowLeft className="text-lg text-yellow-500"/>
                        <small className="text-white text-lg">About Me</small>
                    </div>    
                    <h1 className="text-4xl font-bold text-white">Who is <span className="text-yellow-500 font-bold text-4xl">Wisdom Dickson?</span></h1>
                    <p className="text-gray-300 text-sm">Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit nostrum iste libero facere tempore doloremque.</p>
                    <div className="grid grid-cols-3">
                    {about.map((item, index) => (
                        <div
                        key={index}
                        className="">
                        <h1 className="text-yellow-500 text-2xl">{item.project}</h1>
                        <p className="text-gray-300">{item.text}</p>
                        </div>   
                    ))} 
                    </div>
                    <div className="flex items-center cursor-pointer gap-2">
                        <button className="py-3 px-5 text-white bg-green-900 border-yellow-500 border-2 rounded-lg  cursor-pointer">
                            Download CV 
                        </button>
                        <FaArrowRight className="bg-white text-3xl rounded-full p-2"/> 
                    </div>    
                </div>
            </div>
            </div>
        </div>
    )

}

export default About