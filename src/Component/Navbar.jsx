import { Link } from "react-router-dom";
import { useContext } from "react";
import { ShopContext } from "./Global"; // adjust path if needed

function Navbar() {
  const  data  = useContext(ShopContext);
console.log("Shop Name from Context:", data); // Debugging line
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
      <h2>{shopName}</h2>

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