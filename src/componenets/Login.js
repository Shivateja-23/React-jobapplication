import React from "react"
import Logo from '../Images/Logo.avif';
import { NavLink, useNavigate } from 'react-router-dom'
const Login = () => {
    const navigate = useNavigate()
    const Clickme = () => {
        alert("Login successful")
    }
    const gotoRegister = () => {
        alert("first register the details");
        navigate("/rigister")
    }
    const gotoforgotpassword = () => {

        navigate("/Forgotpassword")
    }
    
    const handleLogin = () => {
        navigate('/ibomma'); 
  };
    return (
      <div> 
            <img src={Logo} className="w-100 position-relative" style={{ height: "100vh"}} />
        
        <div className="d-flex justify-content-center position-absolute w-100" style={{top:"0px",left:"0px"}}>
            <div className="col-md-12 d-flex justify-content-center align-items-center" style={{ height: "100vh" }}>
                <div className="bg-light border-info border-3  shadow-lg border rounded col-md-4"style={{ height: "60vh",opacity:"0.9" }}> 
                   <div className="my-4">

                    <h3>Login Page</h3>
                   </div>
                   <div className="col-md-12">
                    <label>Email Address</label>
                    <input type="email" className="form-control" placeholder="Enter E-mail address"/>
                   </div>
                   <div className="col-md-12 mt-3">
                    <label>Password</label>
                    <input type="password" className="form-control" placeholder="Enter Password"/>
                   </div>
                   
                    <div className="mt-5 d-flex justify-content-center">
                    <button className="col-md-6 btn btn-primary" onClick={handleLogin}>
                     Login
                    </button>
                    </div>

                   <div className="d-flex justify-content-center gap-2 p-2 mt-3">
                    <div className="ponter text-primary" onClick={gotoRegister}>Register?</div>
                    <div className="ml-2 ponter text-info" onClick={gotoforgotpassword}>Forgot password!</div>

                   </div>
                </div>
            </div>
        </div>
        </div>
    )
}
export default Login