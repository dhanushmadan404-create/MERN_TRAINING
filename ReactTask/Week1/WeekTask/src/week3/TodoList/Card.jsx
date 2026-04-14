import React, { useState } from "react";
import * as YUP from "yup";
import { useFormik } from "formik";
import Container from "./Container";
import "./Container.css"
function Card() {
  const [data, setData] = useState([]);

  const validation = YUP.object({
    content: YUP.string()
      .min(10, "Minimum 10 characters required")
      .max(100, "Maximum 100 characters only")
      .required("Content is required"),
    priority: YUP.string().required("Priority is required"),
  });

  const form = useFormik({
    initialValues: {
      content: "",
      priority: "",
    },
    validationSchema: validation,
    onSubmit: (values, { resetForm }) => {
      const newItem = {
        id: Date.now(), 
        content: values.content,
        priority: values.priority,
      };

      setData([...data, newItem]);
      resetForm();
    },
  });

  const handleDelete = (id) => {
    setData(data.filter((item) => item.id !== id));
  };

  return (
    <div>
      <form onSubmit={form.handleSubmit}>
        <input
          type="text"
          name="content"
          placeholder="Enter your content"
          onChange={form.handleChange}
          onBlur={form.handleBlur}
          value={form.values.content}
        />
        {form.touched.content && form.errors.content && (
          <p style={{ color: "red" }}>{form.errors.content}</p>
        )}

        <select
          name="priority"
          onChange={form.handleChange}
          onBlur={form.handleBlur}
          value={form.values.priority}
        >
          <option value="">Select Priority</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        {form.touched.priority && form.errors.priority && (
          <p style={{ color: "red" }}>{form.errors.priority}</p>
        )}

        <button className="Btn" type="submit">Submit</button>
      </form>

      <div className="Box">
        {data.map((item) => (
          <Container
            key={item.id}
            Data={item}
            Delete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}

export default Card;