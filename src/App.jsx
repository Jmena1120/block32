import Books from "./components/Books";
import {Route, Routes} from "react-router-dom"
import Navbar from "./components/Navbar";
import Register from "./components/Register.jsx";
export default function App() {
  return( 
  <>
  {/* <Navbar> */}
    <Routes>
     <Route path="/" element={<Register />} />
     {/* <Route element={<Home></Home>} / */}
    </Routes>
 {/* </Navbar> */}
  </>
)}
