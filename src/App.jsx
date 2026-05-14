import React from 'react'
import {BrowserRouter as Router,Routes ,Route,Link} from "react-router-dom"
import Login from './component/Login'
import Product from './component/Product'
// import SignUp from './component/SignUp'
// import Home from './component/Home'
import NavBar from './component/NavBar'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import NewProduct from './component/NewProduct'
import Update from './component/Update'
export default function App() {
  return (
    <div>
      <Router>
        <NavBar/>
        <Routes>
          {/* <Route path="/" element={<Home/>}/> */}
           <Route path="/Login" element={<Login/>}/>
            {/* <Route path="/SignUp" element={<SignUp/>}/> */}
             <Route path="/Product" element={<Product/>}/>
             <Route path='/NewProduct' element={<NewProduct/>}/>
             <Route path="/Update/:id" element={<Update/>}/>
        </Routes>
      </Router>
    </div>
  )
}
