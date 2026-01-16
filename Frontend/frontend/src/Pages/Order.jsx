import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../Context/App_Context.jsx";

function Orders() {
  const { fetchUserOrders, isauth } = useContext(AppContext);
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isauth) {
      navigate("/login");
      return;
    }

    const loadOrders = async () => {
      const result = await fetchUserOrders();
      if (result.success) {
        setOrders(result.orders);
      }
      setLoading(false);
    };

    loadOrders();
  }, [isauth, fetchUserOrders, navigate]);

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" />
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4">My Orders</h2>

      {orders.length > 0 ? (
        orders.map((order) => (
          <div key={order.id} className="card shadow-sm mb-4">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <h5 className="fw-bold">Order #{order.order_num}</h5>
<p className="text-muted mb-1">
  {new Date(order.order_date).toLocaleDateString()}
</p>

<h5 className="text-primary fw-bold">
  ₹{order.total_amount}
</h5>

                </div>

                <span
                  className={`badge ${
                    order.status === "delivered"
                      ? "bg-success"
                      : order.status === "pending"
                      ? "bg-warning text-dark"
                      : "bg-primary"
                  }`}
                >
                  {order.status}
                </span>
              </div>

              <hr />

              <div className="row">
                <div className="col-md-4">
                  <p className="mb-1 text-muted">Total Amount</p>
                  <h5 className="text-primary fw-bold">
                    ₹{order.total_amount}
                  </h5>
                </div>

                <div className="col-md-4">
                  <p className="mb-1 text-muted">Payment</p>
                  <p className="fw-semibold">{order.payment_method}</p>
                </div>

                <div className="col-md-4">
                  <p className="mb-1 text-muted">Delivery Address</p>
                  <p className="fw-semibold">{order.address}</p>
                </div>
              </div>
            </div>
          </div>
        ))
      ) : (
        <div className="text-center p-5 bg-light rounded shadow-sm">
          <div className="fs-1 mb-3">📦</div>
          <h4>No orders yet</h4>
          <p className="text-muted">
            Start shopping to see your orders here
          </p>
          <button
            className="btn btn-primary"
            onClick={() => navigate("/products")}
          >
            Browse Products
          </button>
        </div>
      )}
    </div>
  );
}

export default Orders;
