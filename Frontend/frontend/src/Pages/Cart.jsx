import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../Context/App_Context.jsx";
import LoadingSpinner from "../Component/Loadspin.jsx";

function Cart() {
  const {fetchCart, updateCartItem, deleteCartItem, reload} = useContext(AppContext);

  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCart = async () => {
      const result = await fetchCart();
      if (result?.cart) {
        setCart(result.cart);
      }
      setLoading(false);
    };
    loadCart();
  }, [reload, fetchCart]);

  const handleQuantityChange = async (id, qty) => {
    if (qty < 1) return;
    await updateCartItem(id, qty);
    setCart(cart.map(item =>
      item.id === id ? { ...item, quantity: qty } : item
    ));
  };

  const handleRemove = async (id) => {
    if (!window.confirm("Remove this item?")) return;
    await deleteCartItem(id);
    setCart(cart.filter(item => item.id !== id));
  };

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container py-5">
      <h2 className="mb-4 fw-bold">🛒 Shopping Cart</h2>

      {cart.length === 0 ? (
        <div className="text-center p-5 border rounded">
          <h4>Your cart is empty</h4>
          <button
            className="btn btn-primary mt-3"
            onClick={() => navigate("/products")}
          >
            Browse Products
          </button>
        </div>
      ) : (
        <div className="row">
          <div className="col-md-8">
            {cart.map(item => (
              <div key={item.id} className="card mb-3 shadow-sm">
                <div className="row g-0 align-items-center">
                  <div className="col-md-3 text-center">
                    <img
                      src={item.image_url || "/images/placeholder.jpg"}
                      alt={item.name}
                      className="img-fluid p-2"
                      style={{ maxHeight: "120px" }}
                    />
                  </div>

                  <div className="col-md-6">
                    <div className="card-body">
                      <h5 className="card-title">{item.name}</h5>
                      <p className="text-muted mb-1">
                        ₹{item.price} / unit
                      </p>

                      <div className="d-flex align-items-center gap-2">
                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() =>
                            handleQuantityChange(item.id, item.quantity - 1)
                          }
                        >
                          −
                        </button>

                        <span className="fw-bold">{item.quantity}</span>

                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() =>
                            handleQuantityChange(item.id, item.quantity + 1)
                          }
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-3 text-center">
                    <h6 className="fw-bold text-primary">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </h6>
                    <button
                      className="btn btn-sm btn-danger mt-2"
                      onClick={() => handleRemove(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ORDER SUMMARY */}
          <div className="col-md-4">
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="fw-bold mb-3">Order Summary</h5>

                <div className="d-flex justify-content-between mb-2">
                  <span>Subtotal</span>
                  <span>₹{totalAmount.toFixed(2)}</span>
                </div>

                <div className="d-flex justify-content-between mb-2">
                  <span>Delivery</span>
                  <span className="text-success">Free</span>
                </div>

                <hr />

                <div className="d-flex justify-content-between fw-bold fs-5">
                  <span>Total</span>
                  <span className="text-primary">
                    ₹{totalAmount.toFixed(2)}
                  </span>
                </div>

                <button
                  className="btn btn-success w-100 mt-4"
                  onClick={() => navigate("/checkout")}
                >
                  Proceed to Checkout
                </button>

                <button
                  className="btn btn-outline-secondary w-100 mt-2"
                  onClick={() => navigate("/products")}
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
