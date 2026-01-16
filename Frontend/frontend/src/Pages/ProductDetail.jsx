import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AppContext } from "../Context/App_Context.jsx";
import LoadingSpinner from "../Component/Loadspin.jsx";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { fetchProductById, addToCart, isauth } = useContext(AppContext);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true);

      const result = await fetchProductById(id);

      if (result?.success && result.product) {
        setProduct(result.product);
      } else {
        alert(result?.message || "Product not found");
        navigate("/products");
      }

      setLoading(false);
    };

    loadProduct();
  }, [id, fetchProductById, navigate]);

  

  if (loading) return <LoadingSpinner />;

  if (!product) {
    return (
      <div className="container py-5 text-center">
        <h3>Product not found</h3>
        <button
          className="btn btn-primary mt-3"
          onClick={() => navigate("/products")}
        >
          Back to Products
        </button>
      </div>
    );
  }

  const totalPrice = product.price * quantity;

  const handleAddToCart = async () => {
    if (!isauth) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    const result = await addToCart(product.product_id || product.id, quantity);;
    alert(result?.message || "Added to cart");
  };

  const handleBuyNow = async () => {
    await handleAddToCart();
    navigate("/cart");
  };

  return (
    <div className="container py-5">
      <nav className="mb-4">
        <span role="button" onClick={() => navigate("/")}>Home</span> /{" "}
        <span role="button" onClick={() => navigate("/products")}>Products</span> /{" "}
        <strong>{product.name}</strong>
      </nav>

      <div className="card shadow-sm p-4">
        <div className="row g-4">
          <div className="col-md-6 text-center">
            <img
              src={product.image_url || "/images/placeholder.jpg"}
              alt={product.name}
              className="img-fluid rounded"
              style={{ maxHeight: "450px", objectFit: "contain" }}
            />
          </div>
          <div className="col-md-6">
            <span className="badge bg-primary mb-2">
              {product.category_name || "Uncategorized"}
            </span>

            <h2 className="fw-bold mt-2">{product.name}</h2>

            {product.brand && (
              <p className="text-muted">
                Brand: <strong>{product.brand}</strong>
              </p>
            )}

            <h3 className="text-primary fw-bold">
              ₹{totalPrice.toFixed(2)}
              <small className="text-muted">
                {" "}({product.price} / {product.unit})
              </small>
            </h3>

            {product.stock_quantity > 0 ? (
              <p className="text-success fw-semibold">
                ✔ In Stock ({product.stock_quantity} {product.unit})
              </p>
            ) : (
              <p className="text-danger fw-semibold">✖ Out of Stock</p>
            )}

            <p className="mt-3">
              {product.description || "No description available."}
            </p>

            <div className="d-flex align-items-center gap-3 my-4">
              <button
                className="btn btn-outline-secondary"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                −
              </button>

              <span className="fw-bold fs-4">{quantity}</span>

              <button
                className="btn btn-outline-secondary"
                onClick={() => setQuantity(quantity + 1)}
                disabled={quantity >= product.stock_quantity}
              >
                +
              </button>

              <span className="text-muted ms-2">{product.unit}</span>
            </div>
            <div className="d-flex gap-3">
              <button
                className="btn btn-primary flex-fill"
                disabled={product.stock_quantity === 0}
                onClick={handleAddToCart}
              >
                Add to Cart
              </button>

              <button
                className="btn btn-success flex-fill"
                disabled={product.stock_quantity === 0}
                onClick={handleBuyNow}
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="alert alert-info text-center mt-5">
        <h5 className="fw-bold">Need Bulk Quantity?</h5>
        <p>Contact us for special pricing & delivery</p>
        <button
          className="btn btn-outline-info"
          onClick={() => navigate("/contact")}
        >
          Request Quote
        </button>
      </div>
    </div>
  );
}

export default ProductDetail;


// import React, {  useContext, useEffect, useState } from "react";
// import {useParams,useNavigate } from "react-router-dom";
// import { AppContext } from "../Context/App_Context.jsx";
// import LoadingSpinner from "../Component/Loadspin.jsx";

// function ProductDetail() {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const { fetchProductById, addToCart, isauth } = useContext(AppContext);
//   const [product, setProduct] = useState(null);
//   const [loading, setLoading] = useState(true);
//    const [quantity, setQuantity] = useState(1);

//   useEffect(() => {
//     const loadProduct = async () => {
//       const result = await fetchProductById(id);
//       if (result.success) {
//         setProduct(result.product);
//       } else {
//         navigate("/products");
//       }
//       setLoading(false);
//     };
//     loadProduct();
//   }, [id, fetchProductById, navigate]);

//   const handleAddToCart = async () => {
//     if (!isauth) {
//       navigate("/login");
//       return;
//     }
//     const result = await addToCart(product.id, quantity);
//     alert(result.message || "Added to cart");
//   };

//   const handleBuyNow = async () => {
//     await handleAddToCart();
//     navigate("/cart");
//   };

//   if (loading) return <LoadingSpinner />;
//   if (!product) return null;

//   return (
//     <div className="container py-5">

//       {/* Breadcrumb */}
//       <nav className="mb-4">
//         <span role="button" onClick={() => navigate("/")}>Home</span> /{" "}
//         <span role="button" onClick={() => navigate("/products")}>Products</span> /{" "}
//         <strong>{product.name}</strong>
//       </nav>

//       <div className="card shadow-sm p-4">
//         <div className="row g-4">

//           {/* IMAGE */}
//           <div className="col-md-6 text-center">
//             <img
//               src={product.image_url || "/images/placeholder.jpg"}
//               alt={product.name}
//               className="img-fluid rounded"
//               style={{ maxHeight: "400px", objectFit: "contain" }}
//             />
//           </div>

//           {/* DETAILS */}
//           <div className="col-md-6">

//             <span className="badge bg-primary mb-2">
//               {product.category_name}
//             </span>

//             <h2 className="fw-bold mt-2">{product.name}</h2>

//             {product.brand && (
//               <p className="text-muted">
//                 Brand: <strong>{product.brand}</strong>
//               </p>
//             )}

//             <h3 className="text-primary fw-bold">
//               ₹{product.price} <small className="text-muted">/ {product.unit}</small>
//             </h3>

//             {product.stock_quantity > 0 ? (
//               <p className="text-success fw-semibold">
//                 ✔ In Stock ({product.stock_quantity} {product.unit})
//               </p>
//             ) : (
//               <p className="text-danger fw-semibold">
//                 ✖ Out of Stock
//               </p>
//             )}

//             <p className="mt-3">{product.description}</p>

//             <div className="d-flex align-items-center gap-3 my-3">
//               <button
//                 className="btn btn-outline-secondary"
//                 onClick={() => setQuantity(Math.max(1, quantity - 1))}
//               >
//                 −
//               </button>

//               <span className="fw-bold">{quantity}</span>

//               <button
//                 className="btn btn-outline-secondary"
//                 onClick={() => setQuantity(quantity + 1)}
//                 disabled={quantity >= product.stock_quantity}
//               >
//                 +
//               </button>

//               <span className="text-muted">{product.unit}</span>
//             </div>

//             {/* ACTIONS */}
//             <div className="d-flex gap-3 mt-3">
//               <button
//                 className="btn btn-primary w-100"
//                 disabled={product.stock_quantity === 0}
//                 onClick={handleAddToCart}
//               >
//                 Add to Cart
//               </button>

//               <button
//                 className="btn btn-success w-100"
//                 disabled={product.stock_quantity === 0}
//                 onClick={handleBuyNow}
//               >
//                 Buy Now
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="alert alert-primary text-center mt-5">
//         <h5 className="fw-bold">Need Bulk Quantity?</h5>
//         <p>Contact us for special pricing</p>
//         <button
//           className="btn btn-outline-primary"
//           onClick={() => navigate("/contact")}
//         >
//           Request Quote
//         </button>
//       </div>

//     </div>
//   );
// }

// export default ProductDetail;
