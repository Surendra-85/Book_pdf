import React from 'react'
import { Link } from 'react-router-dom'

const Signup = () => {
  return (
    <>
    
    <div className="hero bg-base-200 min-h-screen">
    
    <div className="card bg-base-100 w-full max-w-100 h-100 shrink-0 shadow-2xl">
      <div className="card-body h-full">
        <fieldset className="fieldset">
        <label className="label">Name</label>
        <input type="name" className="input" placeholder="Name" />
          <label className="label">Email</label>
          <input type="email" className="input" placeholder="Email" />
          <label className="label">Password</label>
          <input type="password" className="input" placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4 w-80">  SignUP</button>
          <p className='text-[16px]'>Not registered? <Link to="/login"   className="underline text-blue-500 cursor-pointer" >
                  Login
                </Link> 
              </p>

        </fieldset>
      </div>
    </div>
  </div>
  </>
  )
}

export default Signup