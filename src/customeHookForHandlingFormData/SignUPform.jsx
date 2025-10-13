import React from "react";
import useFormData from "./useFormData";

const SignUPform = () => {
  const initialState = {
    name: "",
    email: "",
    password: "",
    c_password: "",
    contact: "",
  };
  const { formdata, handleIputChange, handleSubmit, handleResetForm } =
    useFormData(initialState);
  return (
    <div>
      <div>
        <h1>This is user Login Form</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="enter user name"
            name="name"
            onChange={handleIputChange}
            value={formdata.name}
          />
          <br />
          <br />
          <input
            type="email"
            placeholder="enter user email"
            name="email"
            onChange={handleIputChange}
            value={formdata.email}
          />
          <br />
          <br />
          <input
            type="password"
            placeholder="enter user password"
            name="password"
            onChange={handleIputChange}
            value={formdata.password}
          />
          <br />
          <br />
          <input
            type="password"
            placeholder="enter password for confirm"
            name="c_password"
            onChange={handleIputChange}
            value={formdata.c_password}
          />
          <br />
          <br />
          <input
            type="number"
            placeholder="enter user contact"
            name="contact"
            onChange={handleIputChange}
            value={formdata.contact}
          />
          <br />
          <br />
          <button>submit form</button>
          <br />
          <br />
          <button onClick={handleResetForm}>resetform</button>
        </form>
      </div>
    </div>
  );
};

export default SignUPform;
