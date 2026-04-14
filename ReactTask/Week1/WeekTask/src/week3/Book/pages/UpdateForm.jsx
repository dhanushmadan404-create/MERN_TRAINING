import React from "react";
import { useFormik } from "formik";
import "../style/Form.css";
import * as yup from "yup";
import INITIAL_BOOK_LIST from "../Config/Data";
import Box from "@mui/material/Box";
import { useParams, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { BookList } from "../Context/Create";

function Update() {
  const {books,setBooks}=useContext(BookList)
  const { id } = useParams();
  const navigate = useNavigate();

  const bookValue = books.find(
    (x) => x.id === Number(id)
  );

 
  const ValidationSchema = yup.object({
    name: yup
      .string()
      .min(5)
      .max(30, "The name should not go above 30 characters")
      .required("Please enter the name of the book"),
    poster: yup
      .string()
      .url("Please enter a valid url")
      .required("Please enter the image url"),
    rating: yup
      .number()
      .min(0, "Rating must be at least 0")
      .max(10, "Rating must be at most 10")
      .required("Please enter the rating"),
    summary: yup
      .string()
      .min(30, "Summary should be at least 30 characters")
      .max(200, "Summary should not exceed 200 characters")
      .required("Please write the summary"),
  });

  const formik = useFormik({
    enableReinitialize:true,
    initialValues: {
      id: bookValue.id,
      name: bookValue.name,        
      poster: bookValue.poster,
      rating: bookValue.rating,
      summary: bookValue.summary,
    },
    validationSchema: ValidationSchema,
    onSubmit: (values) => {
      setBooks((prev)=>{
        prev.map((Book)=>{
          Book.id===Number(id)?values:Book
        })
      })

      navigate(-1); 
    },
  });

  return (
    <div className="form-box">
      <h1>Update Book</h1>

      <Box component="form" className="book-form" onSubmit={formik.handleSubmit}>
        <div className="form-sec">
          <label>Book Name:</label>
          <input
            type="text"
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
          <label>Book Url:</label>
          <input
            type="text"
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
          <label>Book Rating:</label>
          <input
            type="number"
            step="0.1"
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
          <label>Book Summary:</label>
          <textarea
            name="summary"
            onChange={formik.handleChange}
            value={formik.values.summary}
            onBlur={formik.handleBlur}
          />
          {formik.touched.summary && formik.errors.summary && (
            <div className="error">{formik.errors.summary}</div>
          )}
        </div>

        <button type="submit">Update</button>
      </Box>
    </div>
  );
}

export default Update;