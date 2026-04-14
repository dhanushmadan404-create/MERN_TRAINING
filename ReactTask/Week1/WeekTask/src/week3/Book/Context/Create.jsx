import React from 'react'
import { createContext,useState } from 'react'
import INITIAL_BOOK_LIST from '../Config/Data';
const BookList=createContext()
function Create( {children}) {
    const [books, setBooks] = useState(INITIAL_BOOK_LIST);
  return (
    <>
    <BookList.Provider value={{books,setBooks}}>
        {children}
    </BookList.Provider>
    </>
  )
}
export {BookList}
export default Create