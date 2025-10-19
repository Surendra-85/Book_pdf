import React from 'react'
import Navbar from '../components/Navbar'
import Courese from '../components/Courese'
import Footer from '../components/Footer'

const Courses = () => {
  return (

<>
<Navbar/>
<div className=" min-h-screen">
        <Courese/>
      </div>
<Footer/>
</>
  )
}

export default Courses