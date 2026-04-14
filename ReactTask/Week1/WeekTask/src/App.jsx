import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { RouterProvider } from 'react-router-dom'
// import Card from "./week3/TodoList/Card"
import Router from './week3/Book/Routers/Router'
// import './App.css'
// import Card from "./week2/MUI/Card"
import Create from './week3/Book/Context/Create';
function App() {

  return (
    <>
    {/* <Card/> */}
    <Create>
      <RouterProvider router={Router} />
    </Create>
    </>
  )
}

export default App
