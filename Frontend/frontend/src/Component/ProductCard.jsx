import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../Context/App_Context.jsx";

function ProductCard({ product }) {
  const { addToCart, isauth } = useContext(AppContext);
  const navigate = useNavigate();

  const handleAddToCart = async () => {
    if (!isauth) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    const result = await addToCart(product.id, 1);
    if (result.success) {
      alert("Added to cart!");
    }
  };

  return (
    <div className="card h-100 shadow-sm border-0">
      <Link to={`/products/${product.id}`}>
        <img src={product.image_url || "/images/placeholder.jpg"} alt={product.name}
          className="card-img-top"
          style={{ height: "200px", objectFit: "cover" }} />
      </Link>

      <div className="card-body d-flex flex-column">
        {product.category_name && ( <span className="badge bg-primary-subtle text-primary mb-2 align-self-start">
            {product.category_name} </span> )}
        <Link to={`/products/${product.id}`} className="text-decoration-none text-dark">
          <h5 className="card-title fw-bold">{product.name}</h5>
        </Link>
        <p className="card-text text-muted small flex-grow-1">{product.description}</p>

        <div className="d-flex justify-content-between align-items-center mt-3">
          <div>
            <span className="fw-bold text-primary fs-5"> ₹{product.price}</span>
            <span className="text-muted small">  /{product.unit}</span>
          </div>

          <button  onClick={handleAddToCart} className="btn btn-primary btn-sm">
            Add to Cart
          </button>
        </div>

      </div>
    </div>
  );
}

export default ProductCard;
