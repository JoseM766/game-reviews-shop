import { Link } from "react-router-dom";
import CartWidget from "../CartWidget/CartWidget";
import { categories } from "../../data/mockGames";
import "./NavBar.css";

const NavBar = () => {
  return (
    <header className="navbar">
      <div className="navbar-top">
        <Link to="/" className="navbar-logo">
          Game<span>Shelf</span>
        </Link>
        <CartWidget />
      </div>

      <nav className="navbar-categories">
        <Link to="/">Todos</Link>
        {categories.map((category) => (
          <Link key={category.id} to={`/categoria/${category.id}`}>
            {category.label}
          </Link>
        ))}
      </nav>
    </header>
  );
};

export default NavBar;
