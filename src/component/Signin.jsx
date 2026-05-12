import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Signin = () => {

  // STATE VARIABLES
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  // STATUS MESSAGES
  const [loading, setloading] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  // NAVIGATION
  const navigate = useNavigate()

  // SIGN IN FUNCTION
  const handleSignin = async (e) => {

    e.preventDefault()

    setloading("Please wait...")
    setError("")
    setSuccess("")

    try {

      // RETRIEVING USER DATA
      const formData = new FormData()

      formData.append("email", email)
      formData.append("password", password)

      // API
      const response = await axios.post(
        "https://moseshyrax.alwaysdata.net/api/signin",
        formData
      )

      if (response.data.user) {

        setSuccess(response.data.message)
        setloading("")

        // STORE USER
        localStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        )

        // NAVIGATE
        navigate("/")

      }

    } catch (error) {

      setError("Invalid email or password")
      setloading("")

    }

  }

  return (

    <div
      className="container-fluid min-vh-100 d-flex justify-content-center align-items-center py-5"
      style={{
        background: " #202940"
      }}
    >

      <div className="row justify-content-center w-100">

        {/* CARD */}
        <div
          className="col-md-6 col-lg-5 card border-0 rounded-5 p-5"
        >

          {/* TITLE */}
          <h1 className='text-dark text-center fw-bold mb-2'>
            Welcome Back
          </h1>

          <p className='text-center text-muted mb-4'>
            Sign in to continue shopping amazing appliances
          </p>

          {/* STATUS */}
          {loading && (
            <div className='alert alert-info text-center'>
              {loading}
            </div>
          )}

          {error && (
            <div className='alert alert-danger text-center'>
              {error}
            </div>
          )}

          {success && (
            <div className='alert alert-success text-center'>
              {success}
            </div>
          )}

          {/* FORM */}
          <form onSubmit={handleSignin}>

            {/* EMAIL */}
            <label className='fw-bold mb-2 text-dark'>
              Email
            </label>

            <input
              type="email"
              placeholder="Enter Your Email"
              className="form-control py-3 rounded-4 mb-4 border-0 shadow-sm"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            {/* PASSWORD */}
            <label className='fw-bold mb-2 text-dark'>
              Password
            </label>

            <input
              type="password"
              placeholder="Enter Your Password"
              className="form-control py-3 rounded-4 mb-5 border-0 shadow-sm"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {/* SIGN IN BUTTON */}
            <button
              type="submit"
              className="btn btn-dark w-100 py-3 fw-bold rounded-pill shadow-lg"
            >
              Sign In
            </button>

            {/* SIGNUP LINK */}
            <div className='text-center mt-4'>

              <Link
                to="/signup"
                className='text-dark text-decoration-none fw-bold'
              >
                Don't have an account yet? Signup
              </Link>

            </div>

          </form>

        </div>

      </div>

    </div>
  )
}

export default Signin