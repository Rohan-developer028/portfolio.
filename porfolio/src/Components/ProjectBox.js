import {CgFileDocument} from "react-icons/cg";
import { FaGithub } from "react-icons/fa";


const  ProjectBox = ({projectPhoto, projectName,id}) => {
  const desc = {
    p1Desc : "Developed a role-based job platform where employers can post jobs and manage applications, and job seekers can browse listings, apply, track application status, and manage profiles with resume uploads. Implemented secure authentication and a responsive user dashboard experience.",
    p1Github : "https://github.com/Rohan-developer028/job-portal",
    
    p2Desc : " Developed a Home Care web application using the MERN stck with secure Login, JWT1-based Authentication, and Email Verification functionality. Designed and implemented an interactive Dashboard and integrated Razorpay payment gateway for seamless online transactions. ",
    p2Github : "https://github.com/Rohan-developer028",
    
    p3Desc : " Implemented secure Login & JWT-based Authentication with protected routes and role-based access control. Managed application-wide state management using React (Context API/Redux) to ensure seamless data flow and UI updates",
    p3Github : "https://github.com/Rohan-developer028/Foodie-mern--forntend-",
    

   
  

  }

  let show ='';
  if(desc[id + 'Github']===""){
    show="none";
  }
    
  return (
    <div className='projectBox'> 
        <img className='projectPhoto' src={projectPhoto} alt="Project display" /> 
        <div>
            <br />
            <h3>{projectName}</h3>
            <br />
            {desc[id + 'Desc']}
            <br />

            <a style={{display:show}} href={desc[id + 'Github']} target='_blank'>
              <button className='projectbtn'><FaGithub/> Github</button>
            </a>

           
        </div>
    </div>
  )
}

export default  ProjectBox