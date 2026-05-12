import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

import Addproduct from './component/Addproduct';
import Signin from './component/Signin';
import Signup from './component/Signup';
import Mpesapayment from './component/Mpesapaymnent';
import Footer from './component/Footer';
import Getproduct from './component/Getproduct';
import Cart from './component/Cart';
import About from './component/Aboutus';
import { House } from 'lucide-react';
import { ShoppingCart } from 'lucide-react';
import { User } from 'lucide-react';
import { LogOut } from 'lucide-react';
import { BookCheck } from 'lucide-react';
import { LayersPlus } from 'lucide-react';


function App() {

  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const toggleNavbar = () => setIsOpen(!isOpen);
  const closeNavbar = () => setIsOpen(false);

  // ALWAYS sync login state from localStorage
  const checkLoginStatus = () => {
    const user = localStorage.getItem("user");
    setIsLoggedIn(!!user);
  };

  useEffect(() => {
    checkLoginStatus();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    closeNavbar();
  };

  return (
    <Router>

      <div
        className="App"
        style={{
          minHeight: "100vh",
          background: "#202940"
        }}
      >

        {/* NAVBAR */}
        <nav
          className='navbar navbar-expand-md p-3 mx-3 mt-3 rounded-4 bg-dark'
        >
          <h2 className='text-light'>Home Store</h2>
          <button
            className="navbar-toggler btn btn-outline-light"
            onClick={toggleNavbar}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}>

            <div className="navbar-nav ms-auto gap-2">

              {/* ALWAYS VISIBLE */}
              <Link to="/" onClick={closeNavbar} className="nav-link fw-bold text-light">
                Home  <House />
              </Link>

              <Link to="/addproduct" onClick={closeNavbar} className="nav-link fw-bold text-light">
                Upload House Appliance  <LayersPlus />
              </Link>

              <Link to="/cart" onClick={closeNavbar} className="nav-link fw-bold text-light">
                Cart <ShoppingCart />
              </Link>

              <Link to="/aboutus" onClick={closeNavbar} className="nav-link fw-bold text-light">
                Learn More  <BookCheck />
              </Link>

              {/* NOT LOGGED IN */}
              {!isLoggedIn && (
                <>
                  <Link to="/signup" onClick={closeNavbar} className="nav-link fw-bold text-light">
                    Signup <LogOut />
                  </Link>

                  <Link
                    to="/signin"
                    onClick={() => {
                      closeNavbar();
                      checkLoginStatus();
                    }}
                    className="nav-link fw-bold text-light"
                  >
                    Signin  <User />
                  </Link>
                </>
              )}

              {/* LOGGED IN */}
              {isLoggedIn && (
                <button
                  onClick={handleLogout}
                  className="btn btn-danger fw-bold rounded-pill px-3"
                >
                  Logout <LogOut />
                </button>
              )}

            </div>

          </div>

        </nav>

        {/* ROUTES */}
        <div className="mt-4">

          <Routes>
            <Route path='/signup' element={<Signup setIsLoggedIn={setIsLoggedIn} />} />
            <Route path='/signin' element={<Signin setIsLoggedIn={setIsLoggedIn} />} />
            <Route path='/' element={<Getproduct />} />
            <Route path='/addproduct' element={<Addproduct />} />
            <Route path='/makepayment' element={<Mpesapayment />} />
            <Route path='/cart' element={<Cart />} />
            <Route path='/aboutus' element={<About/>} />
          </Routes>

        </div>

        {/* FOOTER */}
        <Footer />

      </div>

    </Router>
  );
}

export default App;