import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './Components/Navbar.jsx'
import Home from './pages/Home/Home'
import ServicesDetails from "./pages/Home/services/ServicesDetails";
import './App.css'

function App() {
  return (
    <>
<Navbar/>
<Routes>
<Route path='/' element={<Home/>}/>
<Route path='/services/:slug' element={<ServicesDetails/>}/>
</Routes>
    </>
  )
}

export default App
