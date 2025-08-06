import React from "react";

import { NavLink } from "react-router-dom";
const Registration =() =>{
    const clickme = () => {
        alert("You need to register")
     }
 const submit =()=>{
    
        alert("Register sucessfully")
    
    }
    return(
 
       <div className=  "registration-container"> 
    <div>
        <div>
            <label><h3>Registration</h3></label>
        </div>
        
    <div>
       <label> First Name</label>
        <input type="text" placeholder =" Enter your firstname "/>
    </div>
    <div>
        <label>Middle Name</label>
        <input type="text" placeholder =" Enter your middlename "/>
    </div>
    <div>
       <label> LastName </label>
        <input type="text" placeholder =" Enter your lastname "/>
    </div>
     <div>
        <label>Location</label>
        <textarea  placeholder =" Enter your Location"/>
    </div>
    <div>
        <label>Phone number +91:</label>
        <input type="number" placeholder =" enter your number"/>
    </div>
    <div>
        <label>Pin code:</label>
        <input type="number" placeholder =" Enter your Pin code "/>
    </div>
    <div>
        <label>Full address:</label>
        <textarea  placeholder =" Enter your address "/>
    </div>

    <button onClick={submit}>Submit</button>

    <NavLink to={"/"}>Go to login page</NavLink>
   
   </div> 
    </div>

    )
}

export default Registration