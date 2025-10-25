import React from 'react'
import Navbar from './../Components/UI/Navbar';
import './LoginPage.css'
import { Link } from 'react-router-dom';

const LoginPage = () => {
  return (
    <div className='container'>
      <Navbar />
      <div className="login-container">
        <div className="login-head">
          <h1>Login</h1>
        </div>
        <div className="login-form">
          <form className='form'>
            <div className="form-group">
              <input type="email" name="email" id="email" placeholder='Email' required />
            </div>
            <div className="form-group">
              <input type="password" name="password" id="password" placeholder='Password' required />
            </div>
            <div className="submit-group">
              <Link to="/DashboardPage" className='dashboardPage'> 
                <button className='submit'>
                  Login
                </button>
              </Link>
               
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default LoginPage