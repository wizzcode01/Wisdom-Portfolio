import { useState } from "react"
import { FaArrowRight, FaArrowLeft } from "react-icons/fa"

const Testimonials = ({testimonial}) => {

   const [currentSlide, setCurrentSlide] = useState(0)

   const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0? testimonial.length - 1 : prev - 1))
   }

   const nextSlide = () => {
    setCurrentSlide((prev) => (prev === testimonial.length - 1?  0 : prev + 1 ))
   }

   return (
         <div className="w-full h-full p-10 bg-gray-100 ">
          <div className="flex flex-col justify-center items-center m-5">
             <h4>Clients Testimonials</h4>
             <h1 className="text-4xl font-bold">The Impact of My Work</h1>
             <h1 className="text-yellow-500 text-4xl font-bold"><i>Client Testimonial</i></h1>
          </div>
            <div className="flex justify-center items-center gap-2">
                {testimonial.map((testimons, index) => {
                    let position = "hidden";
                    if (index === currentSlide) position = "center";
                    if (index === (currentSlide - 1 + testimonial.length) % testimonial.length) position = "left";
                    if (index === (currentSlide + 1) % testimonial.length) position = "right";
                    return (
                    <div
                        key={index}
                        className={` transition-all duration-500 ease-in-out ${
                            position === "center"
                            ? "w-[70%] scale-100 z-20"
                            : position === "left" || position === "right"
                            ? "w-[50%] scale-75 z-10 opacity-50"
                            : "hidden"
                        }`}
                    >
                        
                    <div
                    key={index}
                    className="shadow-lg p-4 bg-white w-full h-auto rounded-2xl m-5"
                    >
                        <small className="text-yellow-500">{testimons.star}</small> 
                        <p>{testimons.review}</p>
                        <div>
                            <img src="" alt="" />
                            <div className="flex flex-col">
                            <h1>{testimons.head}</h1>
                            <p>{testimons.desc}</p>
                            </div>
                        </div>
                    </div>
                    </div>
                )})}
               
            </div>  
             <div className="flex justify-center items-center gap-3 m-10">
                    <button onClick={prevSlide}><FaArrowLeft className="text-yellow-500 text-4xl p-2 bg-green-900 rounded-full"/></button>
                    <button onClick={nextSlide}><FaArrowRight className="text-green-900 text-4xl p-2 bg-yellow-500 rounded-full"/></button>
            </div>  
        </div>  
   )
}

export default Testimonials