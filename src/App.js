import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min.js'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Addproduct from './component/Addproduct';
import Signin from './component/Signin';
import Signup from './component/Signup';
import Mpesapayment from './component/Mpesapaymnent';
import Getproduct from './component/Getproduct';
import Footer from './component/Footer';
import { Component as images } from 'react';
function App() {
  return (
    <Router>
    <div className="App">
     <div className='App-header'>
      <h1 className='text-warning'>Welcome to My Major House Appliance</h1>
     </div>
     <nav className='m-2 navbar navbar-expand-md navbar-light bg-light' >
    <button class="navbar-toggler" data-bs-target="#navbarcollapse" data-bs-toggle="collapse">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarcollapse">
      <div class="navbar-nav ms-auto">
    <Link to="/signup" className='text-dark ms-2 nav-link'>Signup</Link> 
    <Link to="/signin" className='text-dark ms-2 nav-link'>Signin</Link>
    <Link to="/" className='text-dark ms-2 nav-link'>HouseAppliance</Link>
    <Link to="/addproduct" className='text-dark ms-2 nav-link'>AddHouseAppliance</Link>

    </div>
    </div>
    </nav>
     {/*linking routes  */}
     <Routes>
      <Route path='/signup' element={<Signup/>}/>
      <Route path='/signin' element={<Signin/>}/>
      <Route path='/' element={<Getproduct/>}/>
      <Route path='/addproduct' element={<Addproduct/>}/>
      <Route path='/makepayment' element={<Mpesapayment/>}/>
     </Routes>
     <Footer/>
     <images/>
    </div>
    </Router>
     
  );
}

export default App;
           
                     
          



  







