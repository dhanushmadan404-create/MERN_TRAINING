import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

function HackathonForm() {
  const [users, setUsers] = useState([]);

  // Validation Schema
  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    email: Yup.string()
      .email("Invalid email")
      .required("Email is required"),
    college: Yup.string().required("College is required"),
    team: Yup.string()
      .min(3, "Team name must be at least 3 characters")
      .required("Team name is required"),
  });

  return (
    <div style={{ padding: "20px" }}>
      <h2>Hackathon Registration</h2>

      <Formik
        initialValues={{
          name: "",
          email: "",
          college: "",
          team: "",
        }}
        validationSchema={validationSchema}
        onSubmit={(values, { resetForm }) => {
          setUsers([...users, values]);
          resetForm();
        }}
      >
        <Form>
          <div>
            <label>Name</label><br />
            <Field name="name" />
            <ErrorMessage name="name" component="div" style={{ color: "red" }} />
          </div>

          <div>
            <label>Email</label><br />
            <Field name="email" />
            <ErrorMessage name="email" component="div" style={{ color: "red" }} />
          </div>

          <div>
            <label>College</label><br />
            <Field name="college" />
            <ErrorMessage name="college" component="div" style={{ color: "red" }} />
          </div>

          <div>
            <label>Team Name</label><br />
            <Field name="team" />
            <ErrorMessage name="team" component="div" style={{ color: "red" }} />
          </div>

          <br />
          <button type="submit">Submit</button>
        </Form>
      </Formik>

      <hr />

      <h3> Registered Users</h3>
      {users.length === 0 ? (
        <p>No users yet</p>
      ) : (
        <ul>
          {users.map((user, index) => (
            <li key={index}>
              <strong>{user.name}</strong> — {user.email} — {user.college} — Team: {user.team}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default HackathonForm;
