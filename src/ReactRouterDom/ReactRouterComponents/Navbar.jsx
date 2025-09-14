import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  let style1 = {
    display: "flex",
    justifyContent: "space-between",
    felxDirection: "row",
  };
  let style2 = {
    textDecoration: "none",
    marginLeft: "2rem",
    fontSize: "larger",
  };

  let style3 = {
    listStyle: "none",
  };
  return (
    <div>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          marginTop: "10px",
          alignItems: "center",
        }}
      >
        <div>MYLOGO</div>
        <div>
          <ul style={style1}>
            <li style={style3}>
              <NavLink style={style2} to="/">
                Home
              </NavLink>
            </li>
            <li style={style3}>
              <NavLink style={style2} to="/about">
                About
              </NavLink>
            </li>
            <li style={style3}>
              <NavLink style={style2} to="/contact">
                Contact
              </NavLink>
            </li>
            <li style={style3}>
              <NavLink style={style2} to="/service">
                Services
              </NavLink>
            </li>
            <li style={style3}>
              <NavLink style={style2} to="/search">
                Search
              </NavLink>
            </li>
            <li style={style3}>
              <NavLink style={style2} to="/login">
                Login
              </NavLink>
            </li>
            <li style={style3}>
              <NavLink style={style2} to="/logout">
                Logout
              </NavLink>
            </li>
            <li style={style3}>
              <NavLink
                style={({ isActive }) => ({
                  color: isActive ? "green" : "purple",
                  marginLeft: "3rem",
                })}
                to="/Demo"
              >
                Demo
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
