"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function FavoritesPage() {
  const [products, setProducts] = useState([]);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    (async () => {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      setProducts(data);
    })();
    setFavorites(JSON.parse(localStorage.getItem("favorites")));
  }, []);

  const favoriteProducts = products.filter((p) => favorites.includes(p.id));

  return (
    <main>
      <h1> Favourites</h1>
      <Link href="/">products ruu butsaad oroh</Link>
      {favoriteProducts.length === 0 ? (
        <p>favourites baihgui bnaaa</p>
      ) : (
        <div>
          {favoriteProducts.map((product) => (
            <div key={product.id}>
              <img src={product.image} alt={product.title} />
              <div>
                <h3>{product.title}</h3>
                <p>${product.price}</p>
                <p>{product.category}</p>
                <p>{product.description}</p>
                <Link href={`/products/${product.id}`}>details harah</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
