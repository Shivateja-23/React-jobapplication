import React from 'react';
import { FaHome } from "react-icons/fa";
import { FaInfoCircle } from 'react-icons/fa';


const Ibomma = () => {
  return (
    <div className='bg-black text-white min-vh-100 position-relative'>
      <div className="position-absolute top-0 end-0 d-flex gap-5 p-2 align-items-center m-3">
       <div className="d-flex align-items-center ">
         <FaHome style={{ color: 'yellow', fontSize: '20px' }} />
          <span className="ms-1 ponter" style={{ color: 'White'}}>Home</span>
        </div>
        <div className="d-flex justify-content-end">
         <FaInfoCircle style={{ color: 'yellow', fontSize: '20px' }} />
         <span className="ms-1  ponter"  style={{ color: 'white'}}>About</span>
        </div>
      </div>

      <div className="col-md-12 d-flex justify-content-center align-items-center" style={{ height: "100vh" }}>
        <div className="text-center">
          <h1>Where Quality & Clarity Matters</h1>
          <p>
            Watch Telugu movies in HD, exclusively available on iBOMMA.<br />
            Developed for smartphone, tablets, PC & TV.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Ibomma;
