import AfterHero from "../components/AfterHero"
import Hero from "../components/Hero"
import Navbar from "../components/Navbar"
import About from "../components/About";
import Education from "../components/Education";
import { FaClipboardCheck, FaChartLine, FaShieldAlt } from "react-icons/fa";
import Pricing from "../components/Pricing";
import Contact from "../components/Contact";


const Landing = () => {
  const heroData = {
    headings:  [ 
            {
                heroH1: "I'm", 
                heroSpan: "Wisdom Dickson"
            },
            {
                heroH1: "Software Engineer",
            },
            {
                heroH1: "Based in Nigeria"
            },
        ],
    
        ptext: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi, delectus! Sapiente placeat nam impedit corporis eligendi nostrum maxime ipsa nulla.",
        button: ["view my portfolio",  "Hire me"]
   }
       const cardData = [
        {
            title: "Accountability & Action",
            content: "Ensure your voice is heard and prompt actions are taken to resolve issues. Reporting helps us track, respond, and improve the services we provide.",
            icon: <FaClipboardCheck/>
        },
        {
            title: "Improved Service Quality",
            content: "Every complaint is an opportunity for improvement. Your feedback helps us enhance processes and deliver better results for everyone.",
            icon: <FaChartLine />
        },
        {
            title: "Safer & Better Environment",
            content: "By reporting concerns, you help create a safe, fair, and respectful environment for all. Together, we can prevent issues from recurring.",
            icon: <FaShieldAlt />
        }
    ]
    const about = [
        {
            project: "200+",
            text:"Project Completed"
        },
         {
            project: "50+",
            text:"Industry Covered"
        },
         {
            project: "18+",
            text:"Years of Experience"
        }
    ]
    
    return (
        <>
            <Navbar/>
            <Hero heroData={heroData}/>
            <AfterHero cardData={cardData}/>
            <About about={about}/>
            <Education/>
            <Pricing/>
            <Contact/>
        </>    
    )
}

export default Landing