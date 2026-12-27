import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './Components/Navbar.jsx'
import Home from './pages/Home/Home'
import ServicesDetails from "./pages/Home/services/ServicesDetails";
import ServiceInfo from './pages/Home/services/ServiceInfo.jsx';
import Footer from './pages/Home/Footer.jsx'
import './App.css'

function App() {
  return (
    <>
<Navbar/>
<Routes>
<Route path='/' element={<Home/>}/>
<Route path='/services/:slug' element={<ServicesDetails/>}/>
<Route path='/services/:slug/:serviceId' element={<ServiceInfo/>}/>
</Routes>
<Footer/>
    </>
  )
}

export default App
