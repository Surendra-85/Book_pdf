import React from 'react'

import { Route, Routes } from 'react-router-dom'
import Home from './home/Home'
import Courses from './courses/Courses'
import Login from './components/Login'
import Signup from './components/Signup'

const App = () => {
  return (
    <div>

      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/course' element={<Courses/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/signup' element={<Signup/>}/>
      </Routes>
    </div>
  )
}

export default App