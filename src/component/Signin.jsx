
import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'


const Signin = () => {

  // declaring state variables
  const[email, setEmail] = useState("")
  const[password, setPassword] = useState("")
  // status  messages
  const[loading,setloading] = useState("")
  const[error,setError] = useState("")
  const[success,setSuccess] = useState("")

  // navigation
  const navigate= useNavigate()

  const handleSignin =async(e) =>{
    e.preventDefault()
    setloading("Please wait...")
    try {
      // retrieving user data
      const formData = new FormData();
      formData.append("email",email)
      formData.append("password",password)
      // adding base url
      const response = await axios.post("https://moseshyrax.alwaysdata.net/api/signin", formData);
      
      if(response.data.user){
        setSuccess(response.data.message)
        setloading("")
        localStorage.setItem("user",JSON.stringify(response.data.user))
        // navigation on successful signin
        navigate("/")
      }
    } catch (error) {
      setError(error)
      
    }

  }
  return (
    <div className="row justify-content-center" id='mose'>
      <div className="col-md-6 card shadow m-3 p-4" >
        <h1>Sign in</h1>
        {/* binding email from form */}
        {loading} <br />
        {error} <br />
        {success} <br />
        <form action="" onSubmit={handleSignin}>
            <label htmlFor="">Email</label>
            <input type="email" placeholder="Enter Your Email" className="form-control"
            onChange={(e)=>setEmail(e.target.value)}/> <br /> <br />
            <label htmlFor="">Password</label>
            <input type="password" placeholder="Enter Your Password" className="form-control"
            onChange={(e)=>setPassword(e.target.value)} /> <br /> <br />
            <input type="submit" value="Signin"  className='btn btn-danger w-100'/> <br /> <br />
            <Link to="/signup" className='name'>Don't have an account yet? Signup</Link>
        </form>
      </div>
    </div>
  )
}

export default Signin
