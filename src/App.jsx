import Books from "./components/Books";

export default function App() {
  return( 
  <>
  <Navbar>
    <Routes>
      <Route element={<Home></Home>} />
    </Routes>
 </Navbar>
  </>
)}
