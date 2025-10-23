import { useState } from 'react'
import './index.css'
import { Route,Routes } from 'react-router-dom'

import TypingSpeed from './components/TypingTest'

function App() {

  return (
    <Routes>
      <Route path='/' element={<TypingSpeed/>}></Route>
    </Routes>
  )
}

export default App
