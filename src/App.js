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
function App() {
  return (
    <Router>
    <div className="App">
     <div className='App-header'>
      <h1 className='text-warning'>Welcome to My Major House Appliance</h1>
     </div>
     {/*linking routes  */}
     <nav>
      <Link to="/signup" className='btn btn-dark'>Signup </Link> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
      <Link to="/signin" className='btn btn-dark'>Signin</Link>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
      <Link to="/" className='btn btn-dark'>HouseAppliance</Link>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
      <Link to="/addproduct" className='btn btn-dark m-4'>AddHouseAppliance</Link>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
     </nav>
     <Routes>
      <Route path='/signup' element={<Signup/>}/>
      <Route path='/signin' element={<Signin/>}/>
      <Route path='/' element={<Getproduct/>}/>
      <Route path='/addproduct' element={<Addproduct/>}/>
      <Route path='/makepayment' element={<Mpesapayment/>}/>
     </Routes>
     <Footer/>
    </div>
    </Router>
     
  );
}

export default App;



  







