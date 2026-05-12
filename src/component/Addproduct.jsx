import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Addproduct = () => {

  // STATE VARIABLES
  const [product_name, setProductName] = useState("")
  const [product_description, setProductDescription] = useState("")
  const [product_cost, setProductCost] = useState("")
  const [product_photo, setProductPhoto] = useState("")

  // STATUS MESSAGES
  const [loading, setLoading] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  // FUNCTION TO ADD PRODUCT
  const handleSubmit = async (e) => {
    e.preventDefault()

    setLoading("Please wait...")
    setError("")
    setSuccess("")

    try {
      const formData = new FormData()

      formData.append("product_name", product_name)
      formData.append("product_description", product_description)
      formData.append("product_cost", product_cost)
      formData.append("product_photo", product_photo)

      const response = await axios.post(
        "https://moseshyrax.alwaysdata.net/api/add_product",
        formData
      )

      setLoading("")
      setSuccess(response.data.success)

    } catch (error) {
      setError(error.message)
      setLoading("")
    }
  }

  return (
    <div
    
    >

      <div className="row justify-content-center w-100">

        {/* CARD */}
        <div
          className="col-md-7 col-lg-6 card border-0 rounded-5 p-5"
        >

          {/* TITLE */}
          <h1 className='text-dark text-center fw-bold mb-2'>
            Add House Appliance
          </h1>

          <p className='text-center text-dark mb-4'>
            Upload and manage amazing appliance products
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

          {/* NAVIGATION */}
          <div className='text-center mb-4'>
            <Link
              to="/"
              className='text-dark text-decoration-none fw-bold'
            >
              ← View Available House Appliances
            </Link>
          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit}>

            {/* PRODUCT NAME */}
            <label className='fw-bold mb-2 text-dark'>
              Product Name
            </label>

            <input
              type="text"
              placeholder='Enter Product Name'
              className='form-control py-3 rounded-4 mb-4 border-0 shadow-sm'
              onChange={(e) => setProductName(e.target.value)}
              required
            />

            {/* PRODUCT DESCRIPTION */}
            <label className='fw-bold mb-2 text-dark'>
              Product Description
            </label>

            <textarea
              placeholder='Enter Product Description'
              className='form-control py-3 rounded-4 mb-4 border-0 shadow-sm'
              rows="4"
              onChange={(e) => setProductDescription(e.target.value)}
              required
            ></textarea>

            {/* PRODUCT COST */}
            <label className='fw-bold mb-2 text-dark'>
              Product Cost
            </label>

            <input
              type="number"
              placeholder='Enter Product Cost'
              className='form-control py-3 rounded-4 mb-4 border-0 shadow-sm'
              onChange={(e) => setProductCost(e.target.value)}
              required
            />

            {/* PRODUCT PHOTO */}
            <label className='fw-bold mb-2 text-dark'>
              Product Photo
            </label>

            <input
              type="file"
              className='form-control py-3 rounded-4 mb-5 border-0 shadow-sm'
              onChange={(e) => setProductPhoto(e.target.files[0])}
              required
            />

            {/* BUTTON */}
            <button
              type="submit"
              className='btn btn-dark w-100 py-3 fw-bold rounded-pill shadow-lg'
            >
              Add House Appliance
            </button>

          </form>

        </div>

      </div>

    </div>
  )
}

export default Addproduct