import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 30px",
        backgroundColor: "lightblue",
      }}
    >
      <h2>Ram Ram  Collection</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        <Link to="/" style={{ textDecoration: "none", color: "black" }}>
          Home
        </Link>

        <Link to="/" style={{ textDecoration: "none", color: "black" }}>
          Products
        </Link>

        <Link to="/" style={{ textDecoration: "none", color: "black" }}>
          Contact
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;