import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

import { useContext } from 'react';
import { BookList } from '../Context/Create';
import "../style/Card.css"


function SingleBook() {
    const {books}=useContext(BookList)
    

    const { id } = useParams()
    const navigate = useNavigate()



    const book = books.find((b) => b.id === Number(id))
 
    if (!book) {
        return <h2>Book Not Found</h2>
    }

    return (

        <div className="CardContainer">
            
            <img src={book.poster} alt="Book" />
            <div className="Title">
                <b>{book.name}</b>
                <b>{book.id}</b>
                <b>{book.rating}</b>
            </div>

            <p>{book.summary}</p>

            <button onClick={() => navigate(-1)}>Go Back</button>
        </div>
    )
}

export default SingleBook
