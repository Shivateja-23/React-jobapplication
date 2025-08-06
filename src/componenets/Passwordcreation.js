import React from "react";
import { NavLink ,useNavigate } from "react-router-dom";
const Passwordcreation = () => {
  const navigate = useNavigate();
  
  const gotopasswordcreation = () => {
    navigate('/Login');
  }
  return(
    
     <div className="col-md-12 d-flex justify-content-center align-items-center" style={{ height: "100vh" }}>
       <div className="bg-light   border-info border-3 shadow-lg border rounded col-md-4" style={{ height: "50vh" }}>
          <div className="my-3 text-center">

                <label>Enter Your new password</label>
                 </div>

                <div className="col-md-12 mt-6">
                    <label>Enter  password</label>
                  <input type="password" className="form-control" placeholder="Enter the password" />
                 </div>

                 <div className="col-md-12 mt-4">
                    <label>Renter password</label>
                   <input type="password" className="form-control" placeholder="Re-enter the password" />
                 </div>

                 <div className=" d-flex  justify-content-center gap-2 p-2 mt-2"/>
                    <div className="mt-3 d-flex justify-content-center">
                    <button className="col-md-6">
                        Submit
                    </button>
                    
                </div>
                <div className="d-flex  justify-content-center gap-2 p-2 mt-2">
                     <NavLink to={"/"}>Go to login page</NavLink></div>
             </div>
        
    </div>
 )

  
}
export default Passwordcreation;