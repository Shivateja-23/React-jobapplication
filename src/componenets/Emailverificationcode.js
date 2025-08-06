import React from "react";
import { NavLink ,useNavigate } from "react-router-dom";

function Emailverificationcode() {
  const navigate = useNavigate(); 

  const gotopasswordcreation = () => {
    
    navigate('/Passwordcreation');
  };
    
return(
        <div className="d-flex d-flex justify-content-center" style={{ height: "100vh" }}>
            <div className="col-md-12 d-flex justify-content-center align-items-center" style={{ height: "100vh" }}>
                <div className="bg-light  border-info border-3 shadow-lg border rounded col-md-4"style={{ height: "30vh" }}> 
                  <div className="my-3"></div>

                  <div className=" text-center text-info fw-bold col-md-12  mt-5">
                    <label>Check your Email enter the verification code</label>
                    <input type="password" className="form-control" placeholder="Enter the code "/>
                   </div>
                 

                   <div className=" d-flex  justify-content-center  gap-2 p-2 mt-2" />
                   <div className="ml-2 ponter text-info" onClick={gotopasswordcreation}>Next</div> 
                  </div>
            </div>
         </div>


    )
    }
 
 export default Emailverificationcode;