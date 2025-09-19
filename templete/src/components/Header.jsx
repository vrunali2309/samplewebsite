import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Header() {
  const navigate=useNavigate();
  const handleLogin=()=>{
    navigate('/login')
  };
    const handleRegister=()=>{
    navigate('/register')
  };

  return (
   <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
  <div className="container-fluid">
    <a className="navbar-brand" href="#">Navbar</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to="/">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/about">About</Link>
        </li>
        
        <li className="nav-item">
          <Link className="nav-link" to="/service">Service</Link>
        </li>
                <li className="nav-item">
          <Link className="nav-link" to="/contact">Contact Us</Link>
        </li>
      </ul>
      <form className="d-flex" role="search">
        
        <button className="btn btn-outline-primary me-2" type="submit" onClick={handleLogin}>Login</button>
        <button className="btn btn-outline-success" type="submit" onClick={handleRegister}>Register</button>
      </form>
    </div>
  </div>
</nav>

  )
}

export default Header