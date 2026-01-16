import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../Context/App_Context.jsx";

function Profile() {
  const {
    getUserProfile,
    updateProfile,
    fetchCart,
    isauth
  } = useContext(AppContext);

  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);

  const [profile, setProfile] = useState(null);
  const [cartItems, setCartItems] = useState([]);

  const [formData, setFormData] = useState({
    username: "",
    email: ""
  });

  useEffect(() => {
    if (!isauth) {
      navigate("/login");
      return;
    }

    const loadData = async () => {
      // 🔹 PROFILE
      const profileRes = await getUserProfile();
      if (profileRes?.user) {
        setProfile(profileRes.user);
        setFormData({
          username: profileRes.user.username || "",
          email: profileRes.user.email || ""
        });
      }

      // 🔹 CART
      const cartRes = await fetchCart();
      if (cartRes?.success) {
        setCartItems(cartRes.cart || []);
      }

      setLoading(false);
    };

    loadData();
  }, [isauth, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await updateProfile(formData.username, formData.email);

    if (res?.success) {
      alert("✅ Profile updated");
      setProfile(res.user);
      setEditing(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" />
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="container py-5">

      {/* PROFILE CARD */}
      <div className="row justify-content-center mb-5">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-body">
              <div className="d-flex justify-content-between mb-3">
                <h4 className="fw-bold">My Profile</h4>
                <button
                  className="btn btn-sm btn-primary"
                  onClick={() => setEditing(!editing)}
                >
                  {editing ? "Cancel" : "Edit"}
                </button>
              </div>

              {editing ? (
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Username</label>
                    <input
                      className="form-control"
                      name="username"
                      value={formData.username}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                      className="form-control"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>

                  <button className="btn btn-success w-100">
                    Save Changes
                  </button>
                </form>
              ) : (
                <>
                  <p><strong>Username:</strong> {profile.username}</p>
                  <p><strong>Email:</strong> {profile.email}</p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* CART PRODUCTS */}
      <div className="row">
        <div className="col-12">
          <h4 className="fw-bold mb-3">🛒 My Cart Products</h4>

          {cartItems.length === 0 ? (
            <div className="alert alert-info text-center">
              No products in cart
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-bordered align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Qty</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map((item) => (
                    <tr key={item.id}>
                      <td>{item.product_name}</td>
                      <td>₹{item.price}</td>
                      <td>{item.quantity}</td>
                      <td className="fw-bold">
                        ₹{item.price * item.quantity}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="text-end">
                <button
                  className="btn btn-primary"
                  onClick={() => navigate("/cart")}
                >
                  Go to Cart
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}

export default Profile;



// import React, { useContext, useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { AppContext } from "../Context/App_Context.jsx";

// function Profile() {
//   const { getUserProfile, updateUserProfile, isauth } =
//     useContext(AppContext);
//   const navigate = useNavigate();

//   const [loading, setLoading] = useState(true);
//   const [editing, setEditing] = useState(false);

//   const [profile, setProfile] = useState(null);
//   const [formData, setFormData] = useState({
//     username: "",
//     email: ""
//   });

//   useEffect(() => {
//     if (!isauth) {
//       navigate("/login");
//       return;
//     }

//     const loadProfile = async () => {
//       const res = await getUserProfile();
//       if (res?.success) {
//         setProfile(res.user);
//         setFormData({
//           username: res.user.username,
//           email: res.user.email
//         });
//       }
//       setLoading(false);
//     };

//     loadProfile();
//   }, [isauth]);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const res = await updateUserProfile(
//       formData.username,
//       formData.email
//     );

//     if (res?.success) {
//       alert("✅ Profile updated successfully");
//       setProfile(res.user);
//       setEditing(false);
//     } else {
//       alert(res?.message || "❌ Update failed");
//     }
//   };

//   if (loading) {
//     return (
//       <div className="text-center py-5">
//         <div className="spinner-border text-primary"></div>
//       </div>
//     );
//   }

//   return (
//     <div className="container py-5">
//       <div className="row justify-content-center">
//         <div className="col-md-6">
//           <div className="card shadow">
//             <div className="card-body p-4">
//               <div className="d-flex justify-content-between align-items-center mb-3">
//                 <h4 className="fw-bold mb-0">My Profile</h4>
//                 <button
//                   className="btn btn-sm btn-primary"
//                   onClick={() => setEditing(!editing)}
//                 >
//                   {editing ? "Cancel" : "Edit"}
//                 </button>
//               </div>

//               {editing ? (
//                 <form onSubmit={handleSubmit}>
//                   <div className="mb-3">
//                     <label className="form-label">Username</label>
//                     <input
//                       type="text"
//                       className="form-control"
//                       name="username"
//                       value={formData.username}
//                       onChange={handleChange}
//                       required
//                     />
//                   </div>

//                   <div className="mb-3">
//                     <label className="form-label">Email</label>
//                     <input
//                       type="email"
//                       className="form-control"
//                       name="email"
//                       value={formData.email}
//                       onChange={handleChange}
//                       required
//                     />
//                   </div>

//                   <button className="btn btn-success w-100">
//                     Save Changes
//                   </button>
//                 </form>
//               ) : (
//                 <>
//                   <p>
//                     <strong>Username:</strong> {profile.username}
//                   </p>
//                   <p>
//                     <strong>Email:</strong> {profile.email}
//                   </p>
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Profile;
