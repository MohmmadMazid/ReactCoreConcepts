import React from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const handleLogin = () => {
    localStorage.setItem("login", "login");
    // console.log(localStorage.getItem("login"));
    navigate("/");
  };

  return (
    <div>
      <h1>Login Page</h1>
      <div>
        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
};

export default Login;
