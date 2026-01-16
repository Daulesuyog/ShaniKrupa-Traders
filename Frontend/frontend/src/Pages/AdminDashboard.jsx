import React, { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppContext } from '../Context/App_Context.jsx';
import LoadingSpinner from '../Component/Loadspin.jsx';

function Dashboard() {
  const { getAdminStats, isauth } = useContext(AppContext);
  const navigate = useNavigate();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isauth || localStorage.getItem('userType') !== 'admin') {
      navigate('/login');
      return;
    }

    const loadStats = async () => {
      const result = await getAdminStats();
      if (result.success) {
        setStats(result.stats);
      }
      setLoading(false);
    };
    loadStats();
  }, [isauth]);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-vh-100 bg-light py-5">
      <div className="container">
        <h1 className="display-4 fw-bold mb-4">Admin Dashboard</h1>

        {/* Stats Cards */}
        <div className="row g-3 mb-4">
          <div className="col-12 col-md-3">
            <div className="card shadow-sm p-3">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <p className="text-muted mb-1">Total Products</p>
                  <p className="h2 fw-bold text-primary">{stats?.productCount || 0}</p>
                </div>
                <div className="fs-1">📦</div>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-3">
            <div className="card shadow-sm p-3">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <p className="text-muted mb-1">Categories</p>
                  <p className="h2 fw-bold text-success">{stats?.categoryCount || 0}</p>
                </div>
                <div className="fs-1">📁</div>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-3">
            <div className="card shadow-sm p-3">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <p className="text-muted mb-1">Total Users</p>
                  <p className="h2 fw-bold text-info">{stats?.userCount || 0}</p>
                </div>
                <div className="fs-1">👥</div>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-3">
            <div className="card shadow-sm p-3">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <p className="text-muted mb-1">Pending Inquiries</p>
                  <p className="h2 fw-bold text-warning">{stats?.inquiryCount || 0}</p>
                </div>
                <div className="fs-1">📧</div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card shadow-sm p-4">
          <h2 className="h4 fw-bold mb-4">Quick Actions</h2>
          <div className="row g-3">
            <div className="col-12 col-md-4">
              <Link
                to="/admin/add-product"
                className="btn btn-primary d-block p-4 text-center"
              >
                <div className="fs-1 mb-2">➕</div>
                <p className="fw-semibold">Add New Product</p>
              </Link>
            </div>

            <div className="col-12 col-md-4">
              <Link
                to="/admin/manage-products"
                className="btn btn-success d-block p-4 text-center"
              >
                <div className="fs-1 mb-2">📋</div>
                <p className="fw-semibold">Manage Products</p>
              </Link>
            </div>

            <div className="col-12 col-md-4">
              <Link
                to="/admin/inquiries"
                className="btn btn-warning d-block p-4 text-center"
              >
                <div className="fs-1 mb-2">📧</div>
                <p className="fw-semibold">View Inquiries</p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;