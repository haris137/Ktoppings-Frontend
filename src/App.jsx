import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Homepage from './Pages/Homepage'
import AboutUs from './Pages/AboutUs'
import ContactUs from './Pages/ContactUs'
import Shop from './Pages/Shop'
import Navbar from './components/Navbar'
import ScrollToTop from './Context/scrolltoTop'
import Sidebar from './components/Sidebar'
import Checkout from './Pages/Checkout'


function App() {
  return<>

      <ScrollToTop/>
      <Navbar/>
      <Sidebar />
     <Routes>
       <Route path='/'  element={<Homepage/>}/>
       <Route path='/about'  element={<AboutUs/>}/>
       <Route path='/contact'  element={<ContactUs/>}/>
       <Route path='/shop'  element={<Shop/>}/>
       <Route path='/checkout'  element={<Checkout/>}/>
      </Routes>
  </>
}

export default App
