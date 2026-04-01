import React, { useEffect, useState } from 'react'
import image from '../logo.svg'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Mycarousel from './Mycarousel';
const Getproduct = () => {

  // declaring state variables
  const[products,setProducts] = useState([]);
  const[loading,setLoading] =useState("");
  const[error,setError] = useState("");

  // image url
  const img_url = "https://moseshyrax.alwaysdata.net/static/images/"

  // navigation
  const navigate = useNavigate()

  // function to call products
  const getProducts = async()=>{
    setLoading("please wait as we retrieve our product")
  try {
    const response = await axios.get("https://moseshyrax.alwaysdata.net/api/get_product_details")
    setProducts(response.data)
    setLoading("")
  } catch (error) {
    setError(error.message)
    
  }
}
  // use effect to retrieve products automatically
  useEffect(()=>{
    // alert("i am here")
    getProducts()
  },[]);
  return (
    <div className='row' id='mose'>
      <h3>Available House Appliance</h3>
      <Mycarousel/>

      {/*binding variables  */}
      {loading}
      {error}
      {/* designing the products card */}

      {products.map((product)=>(
      <div className='col-md-3 justify-content-center mb-4' key={product.product_id}>
        
        <div className='card shadow card-margin'>
          <img className='mt-2 product_img' src={img_url + product.product_photo} alt={product.product_photo} />




          {/* the product details */}

          <div className='card-body'>
            <h5 className='mt-2'>{product.product_name}</h5>
            <p className='text-muted'>{product.product_description}</p>
            <b className='text-warning'>Ksh.{product.product_cost}</b> <br />
            <button className='btn btn-dark mt-2 w-100' 
            onClick={()=> navigate("/makepayment",{state:{product}})}>Purchase Now</button>
          </div>
        </div>
      </div>
      ))}
    </div>
  )
}

export default Getproduct
