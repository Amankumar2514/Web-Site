import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Component/Navbar'
import Home from './Component/Pages/Home'
import About from './Component/Pages/About'
import Services from './Component/Pages/Services'

function App() {
  return (
    <>
      <div>
        {/* All COmponents */}
        <Navbar/>
        <Home/>
        <About/>
        <Services/>
      </div>
       
    </>
  )
}

export default App
