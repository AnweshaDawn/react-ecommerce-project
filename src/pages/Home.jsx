import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home({ setCart }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  if (products.length === 0) {
    return <h3 className="text-center mt-5">Loading products...</h3>;
  }

  return (
    <div className="container mt-4">
      <h3 className="mb-4 fw-bold text-center">🛍️ Explore Products</h3>

      <div className="row">
        {products.map(product => (
          <div className="col-md-3 col-sm-6 mb-4" key={product.id}>
            
            <div className="card h-100 shadow-sm border-0 product-card">
              
              <div className="text-center p-3 bg-light">
                <img
                  src={product.image}
                  alt={product.title}
                  className="img-fluid"
                  style={{ height: "180px", objectFit: "contain" }}
                />
              </div>

              <div className="card-body d-flex flex-column">
                
                <h6
                  className="mb-2"
                  style={{
                    fontSize: "14px",
                    height: "40px",
                    overflow: "hidden"
                  }}
                >
                  {product.title}
                </h6>

                <p className="fw-bold text-success mb-2">
                  ₹{Math.round(product.price * 80)}
                </p>

                <div className="mt-auto">
                  <button
                    className="btn btn-primary w-100 mb-2"
                    onClick={() => setCart(prev => [...prev, product])}
                  >
                    Add to Cart
                  </button>

                  <Link
                    to={`/product/${product.id}`}
                    className="btn btn-outline-dark w-100"
                  >
                    View Details
                  </Link>
                </div>

              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;