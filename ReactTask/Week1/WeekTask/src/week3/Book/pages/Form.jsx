import React from "react";
import { useFormik } from "formik";
import "../style/Form.css"
import * as yup from "yup";
import INITIAL_BOOK_LIST from "../Config/Data";
import Box from "@mui/material/Box"
import { useContext } from "react";
import { BookList } from "../Context/Create";
import { useNavigate } from "react-router-dom";
function Form() {
  const{books,setBooks}=useContext(BookList)
  const navigate=useNavigate()
  const ValidationSchema = yup.object({
    name: yup
      .string()
      .min(5)
      .max(30, "The name should not go above 30 characters ")
      .required("please enter the name of the book"),
    poster: yup
      .string()
      .url("please enter a valid url")
      .required("please enter the image url"),
    rating: yup
      .number()
      .min(0, "rating must be at least 0")
      .max(10, "rating must be at most 10")
      .required("please enter the rating"),
    summary: yup
      .string()
      .min(30, "summary should be at least 30 characters")
      .max(200, "summary should not exceed 200 characters")
      .required("please write the summary"),
  });

  const formik = useFormik({
    initialValues: {
      id: INITIAL_BOOK_LIST.length + 1,
      name: "",
      poster: "",
      rating: "",
      summary: ""
    },
    validationSchema: ValidationSchema,
    onSubmit: (values, { resetForm }) => {
      console.log(values);
      setBooks((pre)=>[...pre,values])
      resetForm();
      navigate(-1)
    },
  });

  return (
    <div className="form-box">
      <h1>Add a New Book</h1>
      <Box component="form" className="book-form" onSubmit={formik.handleSubmit}>
        <div className="form-sec">
          <label htmlFor="BookName">Book Name:</label>
          <input
            type="text"
            placeholder="enter the book name"
            id="BookName"
            name="name"
            onChange={formik.handleChange}
            value={formik.values.name}
            onBlur={formik.handleBlur}
          />
          {formik.touched.name && formik.errors.name && (
            <div className="error">{formik.errors.name}</div>
          )}
        </div>

        <div className="form-sec">
          <label htmlFor="BookUrl">Book Url:</label>
          <input
            type="text"
            placeholder="please place the url here"
            id="BookUrl"
            name="poster"
            onChange={formik.handleChange}
            value={formik.values.poster}
            onBlur={formik.handleBlur}
          />
          {formik.touched.poster && formik.errors.poster && (
            <div className="error">{formik.errors.poster}</div>
          )}
        </div>

        <div className="form-sec">
          <label htmlFor="BookRating">Book rating:</label>
          <input
            type="number"
            step="0.1"
            placeholder="put the rating here"
            id="BookRating"
            name="rating"
            onChange={formik.handleChange}
            value={formik.values.rating}
            onBlur={formik.handleBlur}
          />
          {formik.touched.rating && formik.errors.rating && (
            <div className="error">{formik.errors.rating}</div>
          )}
        </div>

        <div className="form-sec">
          <label htmlFor="BookSummary">Book summary:</label>
          <textarea
            placeholder="write the summary here..."
            id="BookSummary"
            name="summary"
            onChange={formik.handleChange}
            value={formik.values.summary}
            onBlur={formik.handleBlur}
          />
          {formik.touched.summary && formik.errors.summary && (
            <div className="error">{formik.errors.summary}</div>
          )}
        </div>

        <button type="submit">Submit</button>
      </Box>
    </div>
  );
}

export default Form;
