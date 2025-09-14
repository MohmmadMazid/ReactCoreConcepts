import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const Services = () => {
  return (
    <div>
      <h1>Services pages</h1>
      <NavLink to="/service/1">service id 1</NavLink>
      <br></br>
      <NavLink to="/service/2">service id 2</NavLink>
      <br></br>
      <NavLink to="/service/3">service id 3</NavLink>
      <br></br>
      <NavLink to="/service/4">service id 4</NavLink>
      <br></br>
      <Outlet />
    </div>
  );
};

export default Services;
