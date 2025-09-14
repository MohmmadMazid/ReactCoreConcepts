import React from "react";
import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();
  console.log(navigate);
  const handleBack = () => {
    navigate(-1);
  };
  return (
    <div>
      <h1>ABOUT PAGE</h1>
      <div>
        <button onClick={handleBack}>back</button>
      </div>
    </div>
  );
};

export default About;
