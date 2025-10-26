import { Link } from "react-router-dom"

const NavBar = () => {
  return (
    <nav>
    <div>
         <Link to="/">Home</Link>
         <Link to="/about">About</Link>
         <Link to="/contact">Contact</Link>
    </div>
    </nav>
  )
}

export default NavBar
