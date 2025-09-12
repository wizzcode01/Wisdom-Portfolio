import { useState } from "react";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";

const Testimonials = ({ testimonial }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? testimonial.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === testimonial.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="w-full h-full p-6 sm:p-10 bg-gray-100">
      {/* Header */}
      <div className="flex flex-col justify-center items-center mb-8">
        <h4 className="text-lg text-gray-700">Clients Testimonials</h4>
        <h1 className="text-2xl sm:text-4xl font-bold">The Impact of My Work</h1>
        <h1 className="text-yellow-500 text-2xl sm:text-4xl font-bold">
          <i>Client Testimonial</i>
        </h1>
      </div>

      {/* Carousel */}
      <div className="flex justify-center items-center gap-2 w-full overflow-hidden">
        {testimonial.map((testimons, index) => {
          let position = "hidden";
          if (index === currentSlide) position = "center";
          if (index === (currentSlide - 1 + testimonial.length) % testimonial.length)
            position = "left";
          if (index === (currentSlide + 1) % testimonial.length) position = "right";

          return (
            <div
              key={index}
              className={`transition-all duration-500 ease-in-out flex justify-center ${
                position === "center"
                  ? "w-[80%] sm:w-[50%] scale-100 z-20"
                  : position === "left" || position === "right"
                  ? "hidden sm:block sm:w-[30%] scale-90 z-10 opacity-50"
                  : "hidden"
              }`}
            >
              <div className="shadow-lg p-4 sm:p-6 bg-white w-full h-auto rounded-2xl m-2 sm:m-5 text-center">
                <small className="text-yellow-500">{testimons.star}</small>
                <p className="mt-2 text-sm sm:text-base">{testimons.review}</p>
                <div className="flex flex-col items-center mt-4">
                  <img
                    src={testimons.image}
                    alt={testimons.head}
                    className="w-16 h-16 rounded-full object-cover mb-2"
                  />
                  <h1 className="font-bold text-lg">{testimons.head}</h1>
                  <p className="text-gray-600 text-sm">{testimons.desc}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation */}
      <div className="flex justify-center items-center gap-3 mt-6">
        <button onClick={prevSlide}>
          <FaArrowLeft className="text-yellow-500 text-3xl sm:text-4xl p-2 bg-green-900 rounded-full" />
        </button>
        <button onClick={nextSlide}>
          <FaArrowRight className="text-green-900 text-3xl sm:text-4xl p-2 bg-yellow-500 rounded-full" />
        </button>
      </div>
    </div>
  );
};

export default Testimonials;
