import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function ProductDetails({ setCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState({});

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  return (
    <div className="container mt-4">
      <h2>{product.title}</h2>
      <img src={product.image} height="200" />
      <p>{product.description}</p>
      <h4>${product.price}</h4>

      <button
        className="btn btn-success"
        onClick={() => setCart(prev => [...prev, product])}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductDetails;