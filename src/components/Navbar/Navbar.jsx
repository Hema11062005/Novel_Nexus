import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import "./Navbar.css";

function Navbar() {
    const { cartItems } = useContext(CartContext);

    return (
    <nav className="navbar">
        <div className="logo">
        <Link to="/">Novel Nexus</Link>
        </div>

        <ul className="nav-links">
        <li>
            <Link to="/">Home</Link>
        </li>

        <li>
            <Link to="/books">Books</Link>
        </li>

        <li>
            <Link to="/cart">
            Cart ({cartItems.length})
            </Link>
        </li>

        <li>
            <Link to="/login">Login</Link>
        </li>
        </ul>
    </nav>
    );
}

export default Navbar;