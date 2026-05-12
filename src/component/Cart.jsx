import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'


const Cart = () => {

  const [cart, setCart] = useState([])
  const [phone, setPhone] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  const img_url =
    "https://moseshyrax.alwaysdata.net/static/images/"

  // LOAD CART
  useEffect(() => {

    const savedCart =
      JSON.parse(localStorage.getItem("cart")) || []

    setCart(savedCart)

  }, [])

  // TOTAL
  const total = cart.reduce((sum, item) => {

    return sum +
      (Number(item.product_cost) * Number(item.quantity))

  }, 0)

  // REMOVE ITEM
  const removeItem = (id) => {

    const updatedCart =
      cart.filter(item => item.product_id !== id)

    setCart(updatedCart)

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    )
  }

  // UPDATE QUANTITY
  const updateQty = (id, type) => {

    const updatedCart = cart.map(item => {

      if (item.product_id === id) {

        return {
          ...item,
          quantity:
            type === "inc"
              ? item.quantity + 1
              : item.quantity > 1
                ? item.quantity - 1
                : 1
        }
      }

      return item
    })

    setCart(updatedCart)

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    )
  }

  // CHECKOUT
  const handleCheckout = async () => {

    if (!phone) {
      setMessage("Enter phone number")
      return
    }

    if (cart.length === 0) {
      setMessage("Cart is empty")
      return
    }

    setLoading(true)
    setMessage("Processing payment...")

    try {

      const formData = new FormData()

      formData.append("phone", phone)
      formData.append("amount", total)

      const response = await axios.post(
        "https://moseshyrax.alwaysdata.net/api/mpesa_payment",
        formData
      )

      setMessage(
        response.data.message || "Payment initiated ✔"
      )

      if (response.data.success) {

        localStorage.removeItem("cart")
        setCart([])

      }

    } catch (error) {

      setMessage("Payment failed")

    }

    setLoading(false)
  }

  return (

    <div
      className="container-fluid min-vh-100 py-5"
      style={{
        background:
          " #202940"
      }}
    >

      <div className="container">

        {/* TITLE */}
        <h1 className='text-center text-light fw-bold mb-2'>
          Your Shopping Cart
        </h1>

        <p className='text-center text-light mb-5'>
          Review your appliances before checkout
        </p>

        {cart.length === 0 ? (

          <div
            className='card border-0 rounded-5 p-5 text-center mx-auto'
            // style={{
            //   background: "rgba(255,255,255,0.75)",
            //   backdropFilter: "blur(12px)",
            //   boxShadow:
            //     "0 10px 40px rgba(255, 152, 0, 0.2)"
            // }}
          >

            <h4 className='text-light mb-4'>
              Your cart is empty
            </h4>

            <button
              className='btn btn-dark py-3 px-5 fw-bold rounded-pill shadow-lg w-100'
              onClick={() => navigate("/")}
            >
              Go Shopping
            </button>

          </div>

        ) : (

          <>
            {/* PRODUCTS */}
            <div className='row'>

              {cart.map(item => (

                <div
                  className='col-md-4 mb-4'
                  key={item.product_id}
                >

                  <div
                    className='card border-0 rounded-5 h-100 p-3'
                    style={{
                      background: "white",
                      backdropFilter: "blur(12px)",
                      boxShadow:
                        "0 10px 40px rgba(255, 152, 0, 0.15)"
                    }}
                  >

                    <img
                      src={img_url + item.product_photo}
                      alt={item.product_name}
                      className='img-fluid rounded-4'
                      style={{
                        height: "250px",
                        objectFit: "contain"
                      }}
                    />

                    <div className='card-body text-center'>

                      <h5 className='fw-bold text-dark'>
                        {item.product_name}
                      </h5>

                      <h5 className='text-success fw-bold'>
                        Ksh. {item.product_cost}
                      </h5>

                      <p className='text-dark'>
                        Quantity: {item.quantity}
                      </p>

                      {/* QUANTITY BUTTONS */}
                      <div className='d-flex justify-content-center mb-3'>

                        <button
                          className='btn btn-success rounded-circle mx-2'
                          style={{
                            width: "40px",
                            height: "40px"
                          }}
                          onClick={() =>
                            updateQty(item.product_id, "inc")
                          }
                        >
                          +
                        </button>

                        <button
                          className='btn btn-success rounded-circle mx-2 text-white'
                          style={{
                            width: "40px",
                            height: "40px"
                          }}
                          onClick={() =>
                            updateQty(item.product_id, "dec")
                          }
                        >
                          -
                        </button>

                      </div>

                      {/* REMOVE BUTTON */}
                      <button
                        className='btn w-100 py-2 fw-bold rounded-pill'
                        style={{
                          background:
                            "black",
                          color: "white",
                          border: "none"
                        }}
                        onClick={() =>
                          removeItem(item.product_id)
                        }
                      >
                        Remove Item
                      </button>

                    </div>

                  </div>

                </div>

              ))}

            </div>

            {/* TOTAL SECTION */}
            <div
              className='card border-0 rounded-5 p-5 mt-4 mx-auto'
              style={{
                background: "rgba(255,255,255,0.75)",
                backdropFilter: "blur(12px)",
                boxShadow:
                  "0 10px 40px rgba(255, 152, 0, 0.2)",
                maxWidth: "700px"
              }}
            >

              <h2 className='text-center text-success fw-bold mb-4'>
                Total: Ksh {total.toLocaleString()}
              </h2>

              {/* PHONE INPUT */}
              <input
                type='text'
                className='form-control py-3 rounded-4 border-0 shadow-sm mb-4'
                placeholder='Enter phone number (2547XXXXXXXX)'
                onChange={(e) => setPhone(e.target.value)}
              />

              {/* CHECKOUT BUTTON */}
              <button
                className='btn w-100 py-3 fw-bold rounded-pill shadow-lg'
                style={{
                  background:
                    "black",
                  color: "white",
                  fontSize: "18px",
                  border: "none",
                  transition: "0.3s ease-in-out"
                }}
                onClick={handleCheckout}
                disabled={loading}
                onMouseOver={(e) => {
                  e.target.style.transform = "scale(1.03)"
                  e.target.style.boxShadow =
                    "0px 0px 25px rgba(255,152,0,0.7)"
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = "scale(1)"
                  e.target.style.boxShadow = "none"
                }}
              >
                {loading
                  ? "Processing..."
                  : "Pay with M-Pesa"}
              </button>

              {/* STATUS */}
              {message && (
                <p className='text-center mt-4 text-dark fw-bold'>
                  {message}
                </p>
              )}

            </div>

          </>
        )}

      </div>

    </div>
  )
}

export default Cart