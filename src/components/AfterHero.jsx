import { FaArrowLeft, FaArrowRight, } from "react-icons/fa"
const AfterHero = ({cardData}) => {
  return (
    <div className="w-[85%]  ml-32 m-10 mt-32">
        <div className="flex justify-between">
            <div>
                <small className="text-lg">services</small>
                <h3 className="text-3xl font-bold"><span className="text-yellow-400 text-3xl">Services</span>{" "}I Provide</h3>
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
        <div className="flex justify-center items-center mt-5">
            <div className="grid grid-cols-3">
                {cardData.map((item, index) => (
                    <div
                    key={index}
                    className="flex flex-col gap-3 justify-center bg-gray-200 items-start p-5 w-[85%] rounded-lg"
                    >
                        <div className="text-green-900 bg-white rounded-full p-3 text-3xl">{item.icon}</div>
                        <h1 className="font-bold text-[1rem]">{item.title}</h1>
                        <p className="text-sm">{item.content}</p>
                    </div>
                ))}
            </div>
        </div>
    </div>
  )
}

export default AfterHero