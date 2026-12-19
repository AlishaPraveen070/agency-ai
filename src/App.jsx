import React, { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import TrustedBy from './components/TrustedBy.jsx'
import Services from './components/Services.jsx'

function App() {

  const [theme, setTheme] = useState(localStorage.getItem('theme') ? localStorage.getItem('theme') : 'light' )
  return (
    <div className={`${theme === 'dark' ? 'dark' : ''} relative bg-white dark:bg-gray-900`}>
      <Navbar theme = {theme} setTheme = {setTheme}/>
      <Hero/>
      <TrustedBy/>
      <Services/>
    </div>
  )
}

export default App
