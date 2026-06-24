import { useEffect, useState } from "react";
import Navbar from "../component/Navbar";
import Hero from "../component/Hero";
import ProductCard from "../component/ProductCard";

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((response) => response.json())
      .then((data) => {
        console.log(data); // Log the fetched products to the console
        setProducts(data.products);
      });
  }, []);

  return (
    <>
      <Navbar />
      <Hero />

      <div style={{ padding: "20px" }}>
        <h2
          style={{
            marginBottom: "20px",
            fontSize: "28px",
            textAlign: "center",
          }}
        >
          Featured Products
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
            gap: "20px",
          }}
        >
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default Home;