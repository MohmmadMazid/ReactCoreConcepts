import React from "react";
import useFormData from "./useFormData";

const Loginform = () => {
  const initialState = { name: "", email: "", password: "" };
  const { formdata, handleIputChange, handleSubmit, handleResetForm } =
    useFormData(initialState);
  //   console.log("formdata inside the Loginform component ", formdata);
  return (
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
        <button>submit form</button>
        <br />
        <br />
        <button onClick={handleResetForm}>resetform</button>
      </form>
    </div>
  );
};

export default Loginform;
