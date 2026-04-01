import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Addproduct = () => {
  // declaring state variables
  const [product_name,setProductName] = useState("")
  const[product_description,setProductDescription] = useState("")
  const[product_cost,setProductCost] = useState("")
  const[product_photo,setProductPhoto] =useState("")

  // status messages
  const[Loading,setLoading] = useState("")
  const[error,setError] = useState("")
  const[success,setSuccess] =useState("")

  // function add product to database
  const handleSubmit = async(e) =>{
    e.preventDefault();
    setLoading("relax...")

    try {
      // retrieving the product details
      const formData = new FormData();
      formData.append("product_name",product_name)
      formData.append("product_description",product_description)
      formData.append("product_cost",product_cost)
      formData.append("product_photo",product_photo)

      // adding base url to post data
      const response = await axios.post("https://moseshyrax.alwaysdata.net/api/add_product", formData)
      setLoading("")
      setSuccess(response.data.success)
    } catch (error) {
      setError(error.message)
    }
  }
  

  return (
    <div className='row justify-content-center'id='signboxxx'>
      <div className='col-md-6 card shadow m-3 p-4' id='name'>
        <h1>Add HouseAppliance</h1>
        {/* binding variables */}
        {Loading} <br />
        {error} <br />
        {success} <br />
        <nav>
          <Link to="/" className='btn btn-dark'>GET ALL AVAILABLE HOUSE APPLIANCE</Link>
        </nav>
        <form onSubmit={handleSubmit}>
          
          <input type="text" 
          placeholder='Product name' 
          className='form-control'
          onChange={(e)=>setProductName(e.target.value)} required/> <br /> <br />
          <textarea name="" id=""
          placeholder='Product description' 
          className='form-control'
          onChange={(e)=>setProductDescription(e.target.value)
          }required></textarea> <br /> <br />

          <input type="number" 
          placeholder='Product cost' 
          className='form-control'
          onChange={(e)=>setProductCost(e.target.value)
          }required/> <br /> <br />

          <input type="file" 
          placeholder='product photo' 
          className='form-control'
          onChange={(e)=>setProductPhoto(e.target.files[0])}
          required
          /> <br /> <br />
          
          <input type="submit" 
          value="Add House appliance" 
          className='btn btn-danger'/>
        </form>
      </div>
    </div>
  )
}

export default Addproduct

// kotlin
// kotlin language
// kotlin formatter

