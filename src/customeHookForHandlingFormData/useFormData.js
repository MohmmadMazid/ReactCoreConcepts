import { useState } from "react";

const useFormData = (initialvalue = {}) => {
  let [formdata, setFormdata] = useState(initialvalue);
  const handleIputChange = (e) => {
    let { name, value } = e.target;
    setFormdata((prev) => {
      return { ...prev, [name]: value };
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("form data inside the custom useForm hook", formdata);
  };
  const handleResetForm = (e) => {
    e.preventDefault();
    setFormdata(initialvalue);
  };

  return { formdata, handleIputChange, handleSubmit, handleResetForm };
};

export default useFormData;
