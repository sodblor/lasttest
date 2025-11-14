"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function ProductDetailPage() {
  const params = useParams();
  const [product, setProduct] = useState(null);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    if (!params?.id) return;
    (async () => {
      const res = await fetch(`https://fakestoreapi.com/products/${params.id}`);
      const data = await res.json();
      setProduct(data);
    })();
  }, [params?.id]);

  if (!product)
    return (
      <main>
        <p>Loading...</p>
      </main>
    );

  return (
    <main>
      <h1>{product.title}</h1>
      <img
        src={product.image}
        alt={product.title}
        style={{ width: "200px", height: "200px" }}
      />
      <p>${product.price}</p>
      <p>{product.category}</p>
      <Link href="/">butsaad products ruu oroh</Link>
      <button
        className={`favorite-btn ${
          favorites.includes(product.id) ? "active" : ""
        }`}
        onClick={() => toggleFavorite(product.id)}
      >
        {favorites.includes(product.id) ? "★" : "☆"}
      </button>
    </main>
  );
}
