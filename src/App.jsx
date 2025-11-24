import { useState } from "react";
import "./App.css";
import { FaBars } from "react-icons/fa6";
function App() {

  const [toggle,setToggle] = useState(false)
  const [header,setHeader] = useState(false)
  return (
    <>
      <div className="section-dropdown">
        <h1>Dropdown</h1>
       
          <div className="section-droplist">
            <ul className="section-firstlist" style={{left: !header ? "-999px" : "0px"}}>
              <li>Home</li>
              <li>About</li>
              <li className="section-policy" onClick={() => (setToggle(!toggle))}>Policy🔽
                { toggle &&(
                  <ul className="section-newlist">
                    <li className="submenu">company</li>
                    <li className="submenu">press</li>
                    <li className="submenu">employee</li>
                  </ul>)}
             
              </li>
              <li>Contact</li>
              <li>Search</li>
            </ul>
             
           
        
          </div>
           <FaBars className="icon-bar" onClick={() => setHeader(!header)} />
      </div>
    </>
  );
}

export default App;
