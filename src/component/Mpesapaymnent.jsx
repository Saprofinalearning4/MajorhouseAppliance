import React, { useEffect, useState } from 'react'
import image from '../logo.svg'
import { useLocation } from 'react-router-dom'
import axios from 'axios';
const Mpesapayment = () => {
  // declaring state variable
  const {product}=useLocation().state ||{};
  const[phone,setPhone] = useState("")
  const[message,setMessage] = useState("")
  const[error,setError] = useState("")

  // img url
  const img_url = "https://moseshyrax.alwaysdata.net/static/images/"
  const handleSubmit = async(e)=>{
    e.preventDefault()

    setMessage("relax as we process the transaction")
    try {
      // retrieving user and product details
      const formData = new FormData()
      formData.append("phone",phone)
      formData.append("amount",product.product_cost)

      // adding the base url
      const response = await axios.post("http://moseshyrax.alwaysdata.net/api/mpesa_payment", formData)
      console.log(response.data)
    } catch (error) {
      setError(error.message)
    }
  }

  return (
    <div className='row justify-content-center '>
      <h1><i>LIPA NA MPESA</i></h1>
      <div className='col-md-6 card shadow  card-margin m-4 p-4' >
      <img src={img_url + product.product_photo} alt={product.product_photo} />
      <p>Product Name: {product.product_name}</p>
      <p className='text-warning'>Product Cost: Ksh.{product.product_cost}</p>
      {/* bind variables */}
      {phone} <br />
      {message} <br />
      {error} <br />
      {/* phone input */}
      <form action="" onSubmit={handleSubmit}>

        <div className='form-floating mb-3 mt-3'>
        <label for="text"><b>Phone Number</b></label>
        <input 
        type="text" 
        placeholder='Enter phone number'
        className='form-control'
        id='text' 
        onChange={(e)=>setPhone(e.target.value)}/> <br />
        </div>

        <button className='btn btn-dark'>
          Make Payment
        </button>
      </form>
      </div>
    </div>
  )
}

export default Mpesapayment
