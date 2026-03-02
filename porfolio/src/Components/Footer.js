import React from 'react';
import {FaGithub, FaLinkedin} from "react-icons/fa";
import {GrMail} from "react-icons/gr";
import {SiLeetcode} from "react-icons/si"

const Footer = () => {
  return (
    <footer>
      <h4>Developed by Rohan Gupta</h4>
      <h4>Copyright &copy; 2023 DS</h4>
      <div className='footerLinks'>
        <a href="https://github.com/Rohan-developer028" target='_blank'><FaGithub/></a>
        <a href='mailTo:rg3437370@gmail.com' target='_blank'><GrMail/></a>
      </div>
    </footer>
  )
}

export default Footer