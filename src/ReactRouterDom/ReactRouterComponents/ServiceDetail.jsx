import React from "react";
import { useParams } from "react-router-dom";

const ServiceDetail = () => {
  const { id } = useParams();
  console.log("useParams id is ", id);

  return (
    <div>
      <h2>Service Detail Page</h2>
      <p>You're viewing service ID: {id}</p>
    </div>
  );
};

export default ServiceDetail;
