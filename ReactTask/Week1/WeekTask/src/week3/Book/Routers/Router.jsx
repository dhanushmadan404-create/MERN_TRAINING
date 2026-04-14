import React from 'react'
import { createBrowserRouter } from 'react-router-dom'
import Layout from "../Layout/Layout";
import Books from "../pages/Books";
import Form from "../pages/Form";
import Update from "../pages/UpdateForm";
import SingleBook from '../pages/SingleBook';
const Router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                path:"*",
                element:<h1>velliya poda </h1>

            },
            {
                path: "book",
                element: <Books />,
            },
            {
                path: "form",
                element: <Form />,
            },
            {
                path: "update/:id",
                element: <Update />,
            },
            {
                path:"books/:id",
                element:<SingleBook/>
            }
        ],
    },
]);

export default Router
