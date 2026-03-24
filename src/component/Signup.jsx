import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'


const Signup = () => {
// declaring state variables
const[username,setUsername] = useState("")
const[email,setEmail] = useState("")
const[phone,setphone] = useState("")
const[password,setPassword] =useState("")


// status messages
const[loading,setloading] = useState("")
const[error,setError] = useState("")
const[success,setSuccess] = useState("")

// function to submit
const handleSubmit = async(e)=>{
  e.preventDefault()
  setloading("please wait...");
  try {
    // retrieving user details
    const formData = new FormData();
    formData.append("username",username)
    formData.append("email",email)
    formData.append("phone",phone)
    formData.append("password",password)
    
    // adding base url
    const response = await axios.post("https://moseshyrax.alwaysdata.net/api/signup",formData);

    setSuccess(response.data.success)
  } catch (error) {
    setError(error)
  }
}

  return (
    <div className="row justify-content-center m-3" id='mose'>
      <div className="col-md-6 card shadow m-3 p-4">
        <h1>Welcome to my sign up page</h1>
        {/* binding value from form */}
        <h5>{loading}<br/></h5>
        {error}<br/>
        {success}<br/>
        <form onSubmit={handleSubmit}>
            <label htmlFor="">Username</label>
            <input type="text" placeholder='Enter Username' className='form-control' 
            onChange={(e)=>setUsername(e.target.value)} 
            required/><br /> <br />
            <label htmlFor="">Email</label>
            <input type="email"  placeholder='Enter Your Email Address'
            className='form-control' onChange={(e)=>setEmail(e.target.value)} required/> <br /> <br />
            <label htmlFor="">Phone</label>
            <input type="tel" placeholder='Enter Your Phone Number 254(xxxx-xxx-xxx)' 
            className='form-control' onChange={(e)=>setphone(e.target.value)}/> <br /> <br />
            <label htmlFor="">Password</label>
            <input type="password" placeholder='Enter Your Password' className='form-control' 
            onChange={(e)=>setPassword(e.target.value)}
            required/> <br /> <br/> <br /> <br />
            <input type="submit"  value="Create an Account" className='btn btn-danger w-100'/><br /> <br />

             {/* incase someone already has an account */}
          <Link to ='/signin' className='name'>Already have account? Signin</Link>
        </form>
      </div>
    </div>
  )
}

export default Signup
