import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Signup = () => {

  // STATE VARIABLES
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setphone] = useState("")
  const [password, setPassword] = useState("")

  // STATUS MESSAGES
  const [loading, setloading] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  // SUBMIT FUNCTION
  const handleSubmit = async (e) => {

    e.preventDefault()

    setloading("Please wait...")
    setError("")
    setSuccess("")

    try {

      // RETRIEVING USER DETAILS
      const formData = new FormData()

      formData.append("username", username)
      formData.append("email", email)
      formData.append("phone", phone)
      formData.append("password", password)

      // API
      const response = await axios.post(
        "https://moseshyrax.alwaysdata.net/api/signup",
        formData
      )

      setSuccess(response.data.success)
      setloading("")

    } catch (error) {

      setError("Something went wrong. Please try again.")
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
            Create Account
          </h1>

          <p className='text-center text-muted mb-4'>
            Join us and discover amazing appliances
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
          <form onSubmit={handleSubmit}>

            {/* USERNAME */}
            <label className='fw-bold mb-2 text-dark'>
              Username
            </label>

            <input
              type="text"
              placeholder='Enter Username'
              className='form-control py-3 rounded-4 mb-4 border-0 shadow-sm'
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            {/* EMAIL */}
            <label className='fw-bold mb-2 text-dark'>
              Email
            </label>

            <input
              type="email"
              placeholder='Enter Your Email Address'
              className='form-control py-3 rounded-4 mb-4 border-0 shadow-sm'
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            {/* PHONE */}
            <label className='fw-bold mb-2 text-dark'>
              Phone
            </label>

            <input
              type="tel"
              placeholder='Enter Your Phone Number 254(xxx-xxx-xxx)'
              className='form-control py-3 rounded-4 mb-4 border-0 shadow-sm'
              onChange={(e) => setphone(e.target.value)}
            />

            {/* PASSWORD */}
            <label className='fw-bold mb-2 text-dark'>
              Password
            </label>

            <input
              type="password"
              placeholder='Enter Your Password'
              className='form-control py-3 rounded-4 mb-5 border-0 shadow-sm'
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {/* BUTTON */}
            <button
              type="submit"
              className='btn btn-dark w-100 py-3 fw-bold rounded-pill shadow-lg'
            >
              Create an Account
            </button>

            {/* SIGNIN LINK */}
            <div className='text-center mt-4'>

              <Link
                to='/signin'
                className='text-dark text-decoration-none fw-bold'
              >
                Already have an account? Sign In
              </Link>

            </div>

          </form>

        </div>

      </div>

    </div>
  )
}

export default Signup