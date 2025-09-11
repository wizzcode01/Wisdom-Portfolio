import WizzyImage from "../assets/WizzyImg.jpg"

const Hero = ({ heroData }) => {
    return (
        <>
          <div className=" w-full grid grid-cols-2 ml-32 m-10 bg-white">
            <div className="flex flex-col gap-5 w-[80%]">  
              <small className="text-sm"><i>Hello There</i></small>
               <div>
                {heroData.headings.map((item, index) => (
                    <h1
                        key={index}
                        className="text-4xl font-bold"
                        >{item.heroH1}{" "}<span className="text-yellow-500 text-4xl underline decoration-2 decoration-yellow-600">{item.heroSpan}</span>
                        
                    </h1>
                    ))} 
                </div>    
                <p>{heroData.ptext}</p>  
                <div className=" flex gap-2">
                    {heroData.button.map((list, id) => (
                            <button
                            key={id}
                            className={`py-3 px-5 transition-all ease-in-out duration-150 rounded-4xl
                             ${ id === 0
                             ? "hover:bg-white hover:text-green-900 hover:border-green-900 hover:border-2  text-white bg-green-900  hover:font-bold"
                             : "bg-white text-green-900 border-2 border-green-900 hover:bg-green-900 hover:text-white hover:font-bold"
                             }`}
                        >{list}</button>
                    ))}
                </div>
                
             </div>  
            <figure className="w-96 h-96 flex-shrink-0">
                <img 
                src={WizzyImage} 
                className="w-full h-full object-cover rounded-lg" 
                />
                {/* <figcaption className="sr-only">{data.title}</figcaption>*/}  
            </figure>
          </div>
        </>
    )
}
export default Hero