import "./Hero.css";
import { Link } from "react-router-dom";

function Hero() {
    return (
    <section className="hero">
        <h1>Welcome to Novel Nexus</h1>

        <p>
        Discover thousands of books from your
        favourite authors.
        </p>
        <Link to="/books">
    <button className="shop-btn">
    Shop Now
    </button>
</Link>

        
    </section>
);
}

export default Hero;