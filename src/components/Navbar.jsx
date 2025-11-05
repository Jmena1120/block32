import {} from "react-router"

export default function Navbar(){

    return(
        <header>
            <nav>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/login">Login</NavLink>
                <NavLink to="/register> Register</NavLink>
            </nav>
        </header>
    )
}