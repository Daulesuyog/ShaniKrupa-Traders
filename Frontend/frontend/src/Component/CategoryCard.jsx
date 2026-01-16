import React from "react";
import { Link } from "react-router-dom";
import { AppContext } from "../Context/App_Context.jsx";

function CategoryCard({ category }) {
  if (!category) return null;

  return (
    <Link
      to={`/products?category=${category.id}`}
      className="text-decoration-none text-dark"
    >
      <div className="card text-center shadow-sm h-100 border-0">
        <div className="card-body">

          <img
            src={category.image_url || "/images/placeholder.jpg"}
            alt={category.name}
            className="img-fluid mb-3"
            style={{ height: "100px", objectFit: "contain" }}
          />

          <h5 className="fw-bold">{category.name}</h5>

          <p className="text-muted small">
            {category.description || "Quality building materials"}
          </p>

          <span className="text-primary fw-semibold">
            View Products →
          </span>
        </div>
      </div>
    </Link>
  );
}


export default CategoryCard;
