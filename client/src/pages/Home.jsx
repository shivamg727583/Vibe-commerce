import React, { useContext, useEffect, useState } from "react";
import { getProducts} from "../api/api";
import ProductCard from "../components/ProductCard";
import { CartContext } from "../context/CartContext";
import LoadingScreen from "../components/Loading";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading,setLoading] = useState(false);
  const {addItem} = useContext(CartContext);

  useEffect(() => {
    setLoading(true);
    getProducts().then((res) => setProducts(res.data));
    setLoading(false);
  }, []);


  const handleAdd = async (p) => {
    try {
      await addItem({
        productId: p.id,
        title: p.title,
        price: p.price,
        image: p.image,
        qty: 1,
      });
      alert("Added!");
    } catch {
      alert("Please login to add to cart");
    }
  };

  return (
    <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {loading && <LoadingScreen /> }
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onAdd={() => handleAdd(p)} />
      ))}
    </div>
  );
}
