import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Contact = () => {
  const location = useLocation();
  console.log(location.pathname);
  const navigate = useNavigate();
  console.log(navigate);
  const handleBack = () => {
    navigate(-1);
  };
  return (
    <div>
      <h>Contact page</h>
      <div>
        <button onClick={handleBack}>back</button>
      </div>
    </div>
  );
};

export default Contact;
