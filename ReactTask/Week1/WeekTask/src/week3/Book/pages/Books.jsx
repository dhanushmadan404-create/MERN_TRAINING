import React, { useState } from "react";
import Card from "../Components/Card";
import INITIAL_BOOK_LIST from "../Config/Data";
import "../Style/Home.css"
import { BookList } from "../Context/Create";
import { useContext } from "react";
function Books() {
  const{books,setBooks}=useContext(BookList)

  const handleDelete = (id) => {
    const updatedList = books.filter((book) => book.id !== id);
    setBooks(updatedList);
  };
  return (
  <div className="book-container">
  {books.map((book) => (
    <Card
      key={book.id}
      Data={book}
      Delete={handleDelete}
    />
  ))}
</div>
  );
}

export default Books;