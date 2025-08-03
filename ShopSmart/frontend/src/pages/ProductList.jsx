import React, { useEffect, useState } from "react";
import axios from "../services/api";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    axios.get("/products").then(res => setProducts(res.data));
  }, []);
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {products.map(p => (
        <div key={p._id}>
          <img src={p.imageUrl} alt={p.name} />
          <h3>{p.name}</h3>
          <p>${p.price}</p>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
