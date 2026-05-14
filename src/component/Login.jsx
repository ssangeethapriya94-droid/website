import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
// import './Sign.css'
import "./Login.css"

function Login() {

  const navigate = useNavigate()

  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")

  const handleSubmit = (e) => {

    e.preventDefault()

    // AFTER SIGN IN GO TO HOME PAGE

    navigate('/Product')
  }

  return (

    <div className='sign-page'>

      <div className='sign-container'>

        {/* LEFT SIDE */}

        <div className='sign-left'>

          <h1>
            Welcome Back 👋
          </h1>

          <p>
            Sign in to continue shopping with amazing offers and trendy collections.
          </p>

          <img
            src='https://images.unsplash.com/photo-1523275335684-37898b6baf30'
            alt='shopping'
          />

        </div>

        {/* RIGHT SIDE */}

        <div className='sign-right'>

          <form onSubmit={handleSubmit}>

            <h1>Sign In</h1>

            <input
              type='email'
              placeholder='Enter Email'
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              required
            />

            <input
              type='password'
              placeholder='Enter Password'
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              required
            />

            <button>
              Sign In
            </button>

          </form>

        </div>

      </div>

    </div>
  )
}

export default Login