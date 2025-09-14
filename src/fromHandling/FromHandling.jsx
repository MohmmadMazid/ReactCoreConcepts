import React, { useState } from "react";

const FromHandling = () => {
  const [form, setFrom] = useState({
    fName: "",
    lName: "",
    email: "",
    password: "",
    cpassword: "",
  });

  const handleChange = (e) => {
    setFrom((prev) => {
      return { ...prev, [e.target.name]: e.target.value };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    setFrom({
      fName: "",
      lName: "",
      email: "",
      password: "",
      cpassword: "",
    });
  };
  return (
    <div className="classCompo">
      <h1>From Handling In React Js</h1>
      <div>
        <form onSubmit={handleSubmit}>
          <label>enter Fist Name </label>
          <input
            type="text"
            name="fName"
            value={form.fName}
            placeholder="enter first name"
            onChange={handleChange}
          ></input>
          {/* {form.fName.length < 3 ? (
            " "
          ) : (
            <p>pasword lenght should be greater than 3 letter</p>
          )} */}
          <br></br>
          <br></br>
          <label>enter Last Name </label>
          <input
            type="text"
            name="lName"
            value={form.lName}
            placeholder="enter last Name"
            onChange={handleChange}
          ></input>
          <br></br>
          <br></br>
          <label>enter Email </label>
          <input
            type="email"
            name="email"
            value={form.email}
            placeholder="enter Your email"
            onChange={handleChange}
          ></input>
          <br></br>
          <br></br>
          <label>enter PassWord </label>
          <input
            type="text"
            name="password"
            value={form.password}
            placeholder="enter your password"
            onChange={handleChange}
          />
          <br></br>
          <br></br>
          <label>enter Confirm PassWord </label>
          <input
            type="text"
            name="cpassword"
            value={form.cpassword}
            placeholder="confirm your password"
            onChange={handleChange}
          />
          <br></br>
          <br></br>
          <button>submit</button>
        </form>
      </div>
    </div>
  );
};

export default FromHandling;
