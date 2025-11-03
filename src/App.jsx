import React from "react"
import { Route, Routes } from "react-router-dom"
import Home from "./features/Home/pages/Home"


function App() {

  return (
    <Routes>
      <Route path="/" element={<Home></Home>}></Route>
      
    </Routes>
  )
}

export default App
