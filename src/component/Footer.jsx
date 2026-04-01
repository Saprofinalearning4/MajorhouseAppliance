import React from 'react'



const Footer = () => {
  return (
    <div>
      <div className='row bg-dark'>
        <div className='col-md-4'>
          <h1 className='text-light text-center'>About us</h1>
         <p className='text-light text-center' id='sesmo'>This is a house appliance company selling variety of good which we would like your support of buying them. </p>
         <p className='text-light text-center' id='sesmo'>We are located at juja Road at Pangani.</p>
        </div>
        <div className='col-md-4'>
          <h1 className='text-light text-center'>Contact Us</h1>
          <form action="">
          <input type="email" className='form-control' placeholder='Enter your email'/><br />
          <textarea cols="7" rows="7" placeholder="Leave a comment" class="form-control"></textarea><br></br>
          <input type="submit" value="send message" class="btn btn-outline-dark"></input>
          </form>
        </div>
        <div className='col-md-4'>
          <h2 className='text-light text-center'><u>Stay connected</u></h2>
          <div id='i'><img src="/images/fb.png" alt="" className='image' id='img'/>&nbsp;&nbsp;&nbsp;&nbsp;<p className='text-light text-center'>0105024877</p></div> <br />
          <div id='i'><img src="/images/email.jpeg" alt="" className='image' id='img'/>&nbsp;&nbsp;&nbsp;&nbsp;<p className='text-light text-center'>mbuvim534@gmail.com</p></div> <br />
          <div id='i'><img src="/images/whatsapp.png" alt="" className='image'id='img'/>&nbsp;&nbsp;&nbsp;&nbsp;<p className='text-light text-center'>Rasvinamose</p></div> <br />
          <div id='i'><img src="/images/ig.jpeg" alt="" className='image'id='img'/>&nbsp;&nbsp;&nbsp;&nbsp;<p className='text-light text-center'>Moses74808</p></div> <br />
        </div>
        <footer>
          {/* <marquee behavior="" direction="" className='text-light text-center' >Developed by Saprofina</marquee> */}
        </footer>
        
      </div>
        
   

    </div>
  )
}
  // <div className='carousel-caption d-none d-md-block bg-dark opacity-50'>
  //   <h1>Second Slide </h1>
  //   <p>This is Imperial Lounge Collection</p>

  // </div>

export default Footer

              
               
               
               
            
