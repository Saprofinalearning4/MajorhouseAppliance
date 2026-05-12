import React from 'react'

const Footer = () => {
  return (

    <div className='container-fluid bg-dark text-white mt-5 pt-5'>

      <div className='container'>

        <div className='row g-4'>

          {/* ABOUT US */}
          <div className='col-md-4'>

            <div className='p-4 bg-secondary bg-opacity-10 rounded-4 shadow-sm h-100'>

              <h4 className='fw-bold text-white mb-3'>
                About Us
              </h4>

              <p className='text-white small lh-lg'>
                We provide high-quality household appliances designed to make
                your daily life easier and more efficient. From cooking to
                cleaning and storage, our products are built for durability,
                performance, and modern living.
              </p>

            </div>

          </div>

          {/* CONTACT US */}
          <div className='col-md-4'>

            <div className='p-4 bg-secondary bg-opacity-10 rounded-4 shadow-sm h-100'>

              <h4 className='fw-bold text-white mb-3'>
                Contact Us
              </h4>

              <form>

                <input
                  type="text"
                  placeholder="Your Name"
                  className='form-control mb-3 rounded-3'
                />

                <input
                  type="email"
                  placeholder="Your Email"
                  className='form-control mb-3 rounded-3'
                />

                <textarea
                  placeholder="Your Message"
                  className='form-control mb-3 rounded-3'
                  rows="4"
                ></textarea>

                <button
                  className='btn btn-dark w-100 py-3 fw-bold rounded-pill shadow-lg'
                >
                  Send Message
                </button>

              </form>

            </div>

          </div>

          {/* STAY CONNECTED */}
          <div className='col-md-4'>

            <div className='p-4 bg-secondary bg-opacity-10 rounded-4 shadow-sm h-100'>

              <h4 className='fw-bold text-white mb-4 text-center'>
                Stay Connected
              </h4>

              <div className='d-flex align-items-center mb-3 p-2 rounded-3 bg-dark bg-opacity-50'>

                <img
                  src="/images/fb.png"
                  alt=""
                  className='rounded-circle border border-light'
                  width="40"
                  height="40"
                />

                <span className='ms-3 text-white'>Facebook: 0105024877</span>

              </div>

              <div className='d-flex align-items-center mb-3 p-2 rounded-3 bg-dark bg-opacity-50'>

                <img
                  src="/images/email.jpeg"
                  alt=""
                  className='rounded-circle border border-light'
                  width="40"
                  height="40"
                />

                <span className='ms-3 text-white'>Email: mbuvim534@gmail.com</span>

              </div>

              <div className='d-flex align-items-center mb-3 p-2 rounded-3 bg-dark bg-opacity-50'>

                <img
                  src="/images/whatsapp.png"
                  alt=""
                  className='rounded-circle border border-light'
                  width="40"
                  height="40"
                />

                <span className='ms-3 text-white'>WhatsApp: Rasvinamose</span>

              </div>

              <div className='d-flex align-items-center p-2 rounded-3 bg-dark bg-opacity-50'>

                <img
                  src="/images/ig.jpeg"
                  alt=""
                  className='rounded-circle border border-light'
                  width="40"
                  height="40"
                />

                <span className='ms-3 text-white'>Instagram: Moses74808</span>

              </div>

            </div>

          </div>

        </div>

        {/* FOOTER BOTTOM */}
        <div className='text-center text-white border-top border-secondary mt-5 pt-3'>

          <p className='mb-0 small'>
            © 2026 Developed by{" "}
            <span className="fw-bold">
              Saprofina
            </span>
            {" "} | All Rights Reserved
          </p>

        </div>

      </div>

    </div>

  )
}

export default Footer  