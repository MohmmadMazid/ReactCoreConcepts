import React, { useEffect, useState } from "react";

const useFetch = (url) => {
  const [apidata, setApidata] = useState(null);
  useEffect(() => {
    let fetchdata = async () => {
      let response = await fetch(url);
      let data = await response.json();
      console.log("fetched data is ", data);
      setApidata(data);
    };
    fetchdata()
      .then((data) => {
        setApidata(data);
      })
      .catch((err) => {
        console.log("error", err);
      });
  }, [url]);
  return apidata;
};

export default useFetch;
