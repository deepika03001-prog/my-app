import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Ex1 from './Components/Ex1'
import Login from './Components/Login'
import Home from './Components/Home'
import { Navigate } from 'react-router-dom'
// import Update from './Components/Update'

function App() {
  

  return (
   <BrowserRouter>
   <Routes>
    <Route path='/Ex1' element={<Ex1/>}></Route>
    <Route path='/Login' element={<Login/>}></Route> 
    <Route path='/Home' element={<Home/>}></Route>
     <Route path="/" element={<Navigate to="/Login" />} />
    {/* <Route path='/Update' element={<Update/>}></Route> */}
   </Routes>
   </BrowserRouter>
  )
}

export default App
