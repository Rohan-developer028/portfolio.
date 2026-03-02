import React from 'react';
import ProjectBox from './ProjectBox';
import Foodie from '../images/foodie.JPG';
import Home from '../images/home.png';
import job from '../images/job.JPG';

const Projects = () => {
  return (
    <div>
      <h1 className='projectHeading'>My <b>Projects</b></h1>
      <div className='project'>
        <ProjectBox projectPhoto={job} projectName="Job seeker portal" id={"p1"}/>
        <ProjectBox projectPhoto={Home} projectName="Home Care" id={"p2"} />
        <ProjectBox projectPhoto={Foodie} projectName="Foodie" id={"p3"} />
        {/* <ProjectBox projectPhoto={TindogImage} projectName="Tindog" /> */}
      </div>

    </div>
  )
}

export default Projects