import React from "react";
import "./Footer.css";
import Wave from "../../img/wave.png";
import Insta from "@iconscout/react-unicons/icons/uil-instagram";
import Facebook from "@iconscout/react-unicons/icons/uil-facebook";
import Gitub from "@iconscout/react-unicons/icons/uil-github";

const Footer = () => {
  return (
    <div className="footer">
      <img src={Wave} alt="" style={{ width: "100%" }} />
      <div className="f-content">
        <span>kanoking2204@gmail.com</span>
        <div className="f-icons">
          
        <a href="https://github.com/Utsavghelani85">
          <Insta color="white" size={"3rem"} />
        </a>
        <a href="https://www.facebook.com/profile.php?id=61571492526513">
          <Facebook color="white" size={"3rem"} />
        </a>
        <a href="https://www.linkedin.com/in/utsav-ghelani-142359280/">
          <Gitub color="white" size={"3rem"} />
        </a>
        </div>
      </div>
    </div>
  );
};

export default Footer;
