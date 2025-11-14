"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [favorites, setFavorites] = useState([]);
  // json hiij nexd hurvuulj bga fetch hiiged (help)
  useEffect(() => {
    (async () => {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      setProducts(data);
    })();
    setFavorites(JSON.parse(localStorage.getItem("favorites")));
  }, []);
  // ene deer getitems hiij avah gj bgn ( huurhi bi tailbarkaad hiceegeel bn shuu :(   )

  const toggleFavorite = (id) =>
    setFavorites((prev) => {
      const next = prev.includes(id)
        ? prev.filter((f) => f !== id)
        : [...prev, id];
      localStorage.setItem("favorites", JSON.stringify(next));
      return next;
    });
  // ene deer avaad hadgalsan
  return (
    <main>
      <h1 className="text-4xl ">Fake Store Products</h1>
      <Link href="/favorites">favourite harah</Link>
      <div className="grid grid-cols-4 gap-6">
        {products.map((product) => (
          <div key={product.id}>
            <img
              src={product.image}
              alt={product.title}
              style={{ width: "150px", height: "150px" }}
            />
            <h3>{product.title}</h3>
            <p>${product.price}</p>
            <Link
              href={`/products/${product.id}`}
              className="bg-pink-200 px-4 py-3 rounded ml-2 text-black"
            >
              details harah
            </Link>
            <button
              className="bg-pink-400 text-white px-3 py-2 rounded ml-2"
              onClick={() => toggleFavorite(product.id)}
            >
              {favorites.includes(product.id) ? "★" : "☆"}
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}
