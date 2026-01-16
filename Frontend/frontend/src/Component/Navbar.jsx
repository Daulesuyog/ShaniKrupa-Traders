import React, { useContext, useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../Context/App_Context";
import logo from "../../public/ChatGPT Image Jan 2, 2026, 12_01_17 PM.png";

function Navbar() {
  const { isauth, user, logoutUser, fetchCart, reload } = useContext(AppContext);
  const navigate = useNavigate();
  const [cartCount, setCartCount] = useState(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (isauth) {
      fetchCart().then((res) => {
        if (res?.success) {
          setCartCount(res.cart.length);
        }
      });
    } else {
      setCartCount(0);
    }
  }, [isauth, reload]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    setDropdownOpen(false);
    logoutUser();
    alert("Logged out successfully!");
    navigate("/");
  };

  const handleNavigation = (path) => {
    setDropdownOpen(false);
    navigate(path);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary sticky-top">
      <div className="container-fluid px-3">
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <img src={logo} alt="Logo" height="40" />
          <span className="fw-bold d-none d-sm-block">Shanekrupa Traders</span>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">

            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/products">Products</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/contact">Contact</Link>
            </li>

            {isauth ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link position-relative" to="/cart">
                    🛒 Cart
                    {cartCount > 0 && (
                      <span className="badge bg-danger position-absolute top-0 start-100 translate-middle">
                        {cartCount}
                      </span>
                    )}
                  </Link>
                </li>
                {["admin", "manager"].includes(localStorage.getItem("userType")) && (
                  <li className="nav-item">
                    <Link className="nav-link" to="/admin/dashboard">Admin</Link>
                  </li>
                )}
                <li className="nav-item dropdown" ref={dropdownRef}>
                  <button
                    className="nav-link dropdown-toggle btn btn-link text-white text-decoration-none border-0 bg-transparent"
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    style={{ cursor: 'pointer' }}
                  >
                    👤 {user?.username || "User"}
                  </button>

                  <ul className={`dropdown-menu dropdown-menu-end ${dropdownOpen ? 'show' : ''}`}>
                    <li>
                      <button 
                        className="dropdown-item" 
                        onClick={() => handleNavigation('/profile')}
                      >
                        My Profile
                      </button>
                    </li>

                    <li>
                      <button 
                        className="dropdown-item" 
                        onClick={() => handleNavigation('/orders')}
                      >
                        My Orders
                      </button>
                    </li>

                    <li><hr className="dropdown-divider" /></li>

                    <li>
                      <button
                        className="dropdown-item text-danger"
                        onClick={handleLogout}
                      >
                        Logout
                      </button>
                    </li>
                  </ul>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">Login</Link>
                </li>

                <li className="nav-item">
                  <Link className="btn btn-light text-primary ms-lg-2" to="/register">
                    Register
                  </Link>
                </li>
              </>
            )}

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;




// import React, { useContext, useEffect, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { AppContext } from "../Context/App_Context.jsx";
// import logo from "../../public/ChatGPT Image Jan 2, 2026, 12_01_17 PM.png";

// function Navbar() {
//   const { isauth, user, logoutUser, fetchCart, reload } =
//     useContext(AppContext);

//   const navigate = useNavigate();
//   const [cartCount, setCartCount] = useState(0);

//   // Fetch cart count when logged in
//   useEffect(() => {
//     if (isauth) {
//       fetchCart().then((res) => {
//         if (res?.success) {
//           setCartCount(res.cart.length);
//         }
//       });
//     } else {
//       setCartCount(0);
//     }
//   }, [isauth, reload]);

//   const handleLogout = () => {
//     logoutUser();
//     setCartCount(0);
//     navigate("/login");
//   };

//   return (
//     <nav className="navbar navbar-expand-lg navbar-dark bg-primary sticky-top">
//       <div className="container-fluid px-3">

//         {/* LOGO */}
//         <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
//           <img src={logo} alt="Logo" height="40" />
//           <span className="fw-bold d-none d-sm-block">
//             Shanekrupa Traders
//           </span>
//         </Link>

//         {/* TOGGLER */}
//         <button
//           className="navbar-toggler"
//           type="button"
//           data-bs-toggle="collapse"
//           data-bs-target="#navbarNav"
//           aria-controls="navbarNav"
//           aria-expanded="false"
//           aria-label="Toggle navigation"
//         >
//           <span className="navbar-toggler-icon"></span>
//         </button>

//         {/* MENU */}
//         <div className="collapse navbar-collapse" id="navbarNav">
//           <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">

//             <li className="nav-item">
//               <Link className="nav-link" to="/">Home</Link>
//             </li>

//             <li className="nav-item">
//               <Link className="nav-link" to="/products">Products</Link>
//             </li>

//             <li className="nav-item">
//               <Link className="nav-link" to="/contact">Contact</Link>
//             </li>

//             {/* LOGGED IN USER */}
//             {isauth ? (
//               <>
//                 {/* CART */}
//                 <li className="nav-item">
//                   <Link className="nav-link position-relative" to="/cart">
//                     🛒 Cart
//                     {cartCount > 0 && (
//                       <span className="badge bg-danger position-absolute top-0 start-100 translate-middle">
//                         {cartCount}
//                       </span>
//                     )}
//                   </Link>
//                 </li>

//                 {/* ADMIN DASHBOARD */}
//                 {["admin", "manager"].includes(
//                   localStorage.getItem("userType")
//                 ) && (
//                   <li className="nav-item">
//                     <Link className="nav-link" to="/admin/dashboard">
//                       Admin
//                     </Link>
//                   </li>
//                 )}

//                 {/* USER DROPDOWN */}
//                 <li className="nav-item dropdown">
//                   <a
//                     className="nav-link dropdown-toggle"
//                     href="#"
//                     role="button"
//                     data-bs-toggle="dropdown"
//                     aria-expanded="false"
//                   >
//                     👤 {user?.username || "User"}
//                   </a>

//                   <ul className="dropdown-menu dropdown-menu-end">
//                     <li>
//                       <Link className="dropdown-item" to="/profile">
//                         My Profile
//                       </Link>
//                     </li>

//                     <li>
//                       <Link className="dropdown-item" to="/orders">
//                         My Orders
//                       </Link>
//                     </li>

//                     <li><hr className="dropdown-divider" /></li>

//                     <li>
//                       <button
//                         className="dropdown-item text-danger"
//                         onClick={handleLogout}
//                       >
//                         Logout
//                       </button>
//                     </li>
//                   </ul>
//                 </li>
//               </>
//             ) : (
//               <>
//                 {/* NOT LOGGED IN */}
//                 <li className="nav-item">
//                   <Link className="nav-link" to="/login">
//                     Login
//                   </Link>
//                 </li>

//                 <li className="nav-item">
//                   <Link
//                     className="btn btn-light text-primary ms-lg-2"
//                     to="/register"
//                   >
//                     Register
//                   </Link>
//                 </li>
//               </>
//             )}
//           </ul>
//         </div>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;


