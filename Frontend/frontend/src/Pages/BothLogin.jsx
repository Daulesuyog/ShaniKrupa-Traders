import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../Context/App_Context.jsx";

function Login() {
  const { loginUser, loginAdmin } = useContext(AppContext);
  const navigate = useNavigate();

  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "", username: "", password: ""});

  const [alert, setAlert] = useState({
    show: false, type: "success",  message: "",});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const showAlert = (type, message) => {
    setAlert({ show: true, type, message });
    setTimeout(() => {
      setAlert({ show: false, type: "", message: "" });
    }, 2500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    let result;
    if (isAdmin) {
      result = await loginAdmin(formData.username, formData.password);
    } else {
      result = await loginUser(formData.email, formData.password);
    }

    if (result?.success) {
      showAlert("success", result.message || "Login successful");

      setTimeout(() => {
        navigate(isAdmin ? "/admin/dashboard" : "/products");
      }, 1200);
    } else {
      showAlert("danger", result?.message || "Login failed");
    }

    setLoading(false);
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          {alert.show && (
            <div
              className={`alert alert-${alert.type} text-center fw-semibold`}
              role="alert"
            >
              {alert.message}
            </div>
          )}

          <div className="card shadow-sm">
            <div className="card-body p-4">
              <h3 className="text-center fw-bold mb-3">
                {isAdmin ? "Admin Login" : "User Login"}
              </h3>
              <div className="btn-group w-100 mb-4">
                <button
                  type="button"
                  className={`btn ${
                    !isAdmin ? "btn-primary" : "btn-outline-primary"
                  }`}
                  onClick={() => setIsAdmin(false)}
                >
                  User
                </button>
                <button
                  type="button"
                  className={`btn ${
                    isAdmin ? "btn-primary" : "btn-outline-primary"
                  }`}
                  onClick={() => setIsAdmin(true)}
                >
                  Admin
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                {!isAdmin ? (
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                ) : (
                  <div className="mb-3">
                    <label className="form-label">Username</label>
                    <input
                      type="text"
                      name="username"
                      className="form-control"
                      value={formData.username}
                      onChange={handleChange}
                      required
                    />
                  </div>
                )}
                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    name="password"
                    className="form-control"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100"
                  disabled={loading}
                >
                  {loading ? "Logging in..." : "Login"}
                </button>
              </form>

              {!isAdmin && (
                <p className="text-center mt-3">
                  Don’t have an account?{" "}
                  <Link to="/register">Register</Link>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
