import Login from './componenets/Login';
import Registration from './componenets/Registation';
import Forgotpassword from './componenets/Forgotpassword'
import Emailverificationcode from './componenets/Emailverificationcode'
import Passwordcreation from './componenets/Passwordcreation';
import Ibomma from './componenets/Ibomma'
import './App.css';
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom';

function App() {

  // javascript
  //return html
  return (
    <div className="App">
  <BrowserRouter>
  <Routes>
      <Route path={"/"} element={<Login/>}></Route>
      <Route path='/rigister' element={<Registration/>}></Route>
      <Route path='/Forgotpassword' element={<Forgotpassword/>}></Route>
      <Route path='/Emailverificationcode' element={<Emailverificationcode/>}></Route>
      <Route path='/Passwordcreation' element={<Passwordcreation/>}></Route>
      <Route path="/ibomma" element={<Ibomma />} />
     </Routes>
  </BrowserRouter>
      
     
    </div>
  );
}

export default App;
