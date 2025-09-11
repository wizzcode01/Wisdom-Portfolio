import AfterHero from "../components/AfterHero"
import Hero from "../components/Hero"
import Navbar from "../components/Navbar"
import About from "../components/About";
import Education from "../components/Education";
import { FaClipboardCheck, FaChartLine, FaShieldAlt, FaArrowRight } from "react-icons/fa";
import Pricing from "../components/Pricing";
import Contact from "../components/Contact";
import Testimonial from "../components/Testimonial";
import Footer from "../components/Footer";
import Projects from "../components/Projects";
import portfolioImage from "../assets/portfolio.png";
import complaints from "../assets/complaints.png";
import schools from "../assets/schools.png";
import vanilla from "../assets/vanilla.png";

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
    const testimonial = [
        {
            star: "★ ★ ★ ★ ☆ 5.0",
            review: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure facere tempora reprehenderit magni rem quod ipsum fugit, dolore at quasi!",
            img: "",
            head:"Lewis Samuel",
            desc: "Founder, Lewis Ventures"
        },
         {
            star: "★ ★ ★ ★ 4.0",
            review: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure facere tempora reprehenderit magni rem quod ipsum fugit, dolore at quasi!",
            img: "",
            head:"Lewis Samuel",
            desc: "Founder, Lewis Ventures"
        },
         {
            star: "★ ★ ★ ★ ☆ 5.0",
            review: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure facere tempora reprehenderit magni rem quod ipsum fugit, dolore at quasi!",
            img: "",
            head:"Lewis Samuel",
            desc: "Founder, Lewis Ventures"
        },
         {
            star: "★ ★ ★ ★ ☆ 5.0",
            review: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure facere tempora reprehenderit magni rem quod ipsum fugit, dolore at quasi!",
            img: "",
            head:"Lewis Samuel",
            desc: "Founder, Lewis Ventures"
        },
         {
            star: "★ ★ ★ ★ 4.0",
            review: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure facere tempora reprehenderit magni rem quod ipsum fugit, dolore at quasi!",
            img: "",
            head:"Lewis Samuel",
            desc: "Founder, Lewis Ventures"
        },
    ]
    const projects = [
        {
            image: portfolioImage,
            title: "Portfolio Website",
            description: "A personal portfolio showcasing projects and skills.",
            button: <FaArrowRight className="text-4xl text-black bg-white p-2 rounded-full border-green-700 border-2 cursor-pointer"/>,
        },
          {
            image: complaints,
            title: "A User Complaints Managenment System",
            description: "A web app for managing and tracking user complaints efficiently.",
            button: <FaArrowRight className="text-4xl text-black bg-white p-2 rounded-full border-green-700 border-2 cursor-pointer"/>,
        },
          {
            image: schools,
            title: "School Management App",
            description: "A full-featured school app with results checking & payments.",
            button: <FaArrowRight className="text-4xl text-black bg-white p-2 rounded-full border-green-700 border-2 cursor-pointer"/>,
        },
         {
            image: vanilla,
            title: "Vanilla JS Projects",
            description: "A collection of small projects built with vanilla JavaScript.",
            button: <FaArrowRight className="text-4xl text-black bg-white p-2 rounded-full border-green-700 border-2 cursor-pointer"/>,
        },
        
    ]
    
    return (
        <>
            <Navbar/>
            <Hero heroData={heroData}/>
            <AfterHero cardData={cardData}/>
            <About about={about}/>
            <Projects projects={projects}/>
            <Education/>
            <Pricing/>
            <Contact/>
            <Testimonial testimonial={testimonial}/>
            <Footer/>
        </>    
    )
}

export default Landing