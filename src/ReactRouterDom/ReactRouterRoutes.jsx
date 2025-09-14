import React from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";

import Home from "./ReactRouterComponents/Home";
import About from "./ReactRouterComponents/About";
import Contact from "./ReactRouterComponents/Contact";
import Services from "./ReactRouterComponents/Services";
import Navbar from "./ReactRouterComponents/Navbar";
import ServiceDetail from "./ReactRouterComponents/ServiceDetail";
import SearchParams from "./ReactRouterComponents/SearchParams";
import Protected from "./ReactRouterComponents/Protected";
import Login from "./ReactRouterComponents/Login";
import Logout from "./ReactRouterComponents/Logout";
const ReactRouterRoutes = () => {
  return (
    <div>
      <div>
        <Navbar />
      </div>

      <div>
        <Routes>
          {/* <Route path="/" element={<       Home />} /> */}
          {/* making protected route */}
          <Route path="/" element={<Protected Component={Home} />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="service" element={<Services />}>
            {/* <Route path=":id" element={<ServiceDetail />} /> */}
            <Route
              path=":id"
              element={<Protected Component={ServiceDetail} />}
            />
          </Route>
          <Route path="/search" element={<SearchParams />} />
          <Route path="/Demo" element={<h1>This is The Demo Page</h1>} />
          <Route path="/login" element={<Login />} />
          <Route path="/logout" element={<Logout />} />
        </Routes>
      </div>
    </div>
  );
};

export default ReactRouterRoutes;
