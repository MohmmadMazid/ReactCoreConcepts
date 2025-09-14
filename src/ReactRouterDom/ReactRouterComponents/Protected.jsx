import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Protected = (prop) => {
  const navigate = useNavigate();
  const { Component } = prop;

  useEffect(() => {
    const login = localStorage.getItem("login");

    if (!login) {
      navigate("/login");
    } else {
      navigate("/");
    }
  }, []);
  return (
    <div>
      <Component />
    </div>
  );
};

export default Protected;
