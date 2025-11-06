import {NavLink} from "react-router-dom"

export default function Navbar(){

    return(
        <header>
            <nav>
                {/* <NavLink to="/">Home</NavLink> */}
                <NavLink to="/login">Login</NavLink>
                <NavLink to="/"> Register</NavLink>
            </nav>
        </header>
    )
}