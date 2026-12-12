import React, { useState } from 'react'
import Navbar from './components/navbar'

function App() {

  const [theme, setTheme] = useState('light')
  return (
    <div className={`${theme === 'dark' ? 'dark' : ''} relative`}>
      <Navbar theme = {theme} setTheme = {setTheme}/>
    </div>
  )
}

export default App
