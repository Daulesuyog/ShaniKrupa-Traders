import { useState, useEffect } from "react";
import { AppContext } from "./App_Context";
import axios from "axios";

function AppState({children}){
    const url = "http://localhost:3000/api";

    const [token, settoken] = useState("");
    const [isauth, setisauth] = useState(false);
    const[reload, setreload] = useState(false);
    const [user, setuser] = useState(null);

    useEffect(() => {
        const tokenfromlocalstorage = localStorage.getItem('token');
         const userFromLocalStorage = localStorage.getItem('user');
        if(tokenfromlocalstorage){
            settoken(tokenfromlocalstorage);
            setisauth(true);
        }

         if (userFromLocalStorage) {
          setuser(JSON.parse(userFromLocalStorage));
    }
    }, []);

    useEffect(() => {
        if(token) {
            localStorage.setItem('token', token);
        }
    }, [token]);

   const fetchAllCategories = async () => {
    try {
        const api = await axios.get(`${url}/category`, {
            headers: {"Content-Type": "application/json"}
        });
        return  {category: api.data.category || api.data.categories || [],}
       
    }catch(error){
        return{message:error.response?.data?.error || "Failed to fetch category"}
    }
   };

    const categoryById = async (id) => {
        try {
            const api = await axios.get(`${url}/category/${id}`, {
                headers: {"Content-Type" : "application/json"}
            });
            return{category:api.data.category || []}
        }catch(error){
            return{message: error.response?.data?.error || "Failed to get ctegories"}
        }
    };

   const createCategory = async (name, description,image_url,  parent_id) => {
    try {
        const api = await axios.post(`${url}/category/createCategory`,{name, description, image_url, parent_id},{
             headers: {"Content-Type":"application/json", Authorization: `Bearer ${token || localStorage.getItem('token') || ''}`}
        });
        return {category:api.data.category, message: api.data.message || "Category created successfully"}
    }catch(error){
        return {message:error.response?.data?.error || "Failed to create category"}
    }
   };

   const updateCategory = async (id,name, description, image_url) =>{
    try {
        const api = await axios.put(`${url}/category/${id}`,{name, description, image_url}, {
            headers: {"Content-Type" : "application/json", Authorization: `Bearer ${token || localStorage.getItem('token' || '')}`
        }});
        return {category: api.data.category, message: api.data.message || "Updated Successfully"};
    }catch(error){
        return {message: error.response?.data?.error || "Failed to update category"}
    }
   };

   const deleteCategory = async(id) => {
    try {
    const api = await axios.delete(`${url}/category/${id}`, {
        headers: {
            "Content-Type:": "application/json", Authorization: `Bearer ${token || localStorage.getItem('token') || ''}`}
    });
    return {category: api.data.category, message:api.data.message || "Deleted category Successfully"};
    }catch(error){
        return {message: error.response?.data?.error || "Failed to delete category"};
    }
   };

   const fetchAllProducts = async() =>{
    try{
        const api = await axios.get(`${url}/products/`,{
            headers: {"Content-Type": "application/json"}
        });
        return{products: api.data.products || []};
    }catch(error){
        return{message: error.response?.data?.error || "Failed to fetch Products"}
    }
   };
  
   const fetchProductById = async (id) => {
  try {
    const api = await axios.get(`${url}/products/${id}`, {
      headers: { "Content-Type": "application/json" }
    });
    let productData = null;
    if (api.data.product) {
      productData = api.data.product;
    } else if (api.data.data) {
      productData = api.data.data;
    } else if (api.data.id) {
      productData = api.data;
    } else if (Array.isArray(api.data)) {
      productData = api.data[0];
    }

    if (productData) {
      return { success: true, product: productData };
    } else {
      return { success: false, message: "Product not found in response" };
    }
  } catch (error) {
    console.error("Error fetching product:", error.response || error);
    return {
      success: false,
      message: error.response?.data?.error || "Failed to fetch product"
    };
  }
};

   const searchProduct = async(query) =>{
    try {
        const api = await axios.get(`${url}/products/search?q=${query}`, {
            headers: {"Content-Type": "application/json"}
        });
        return {products: api.data.products || []}
    }catch(error){
        return {message: error.response?.data?.error || "Search Failed"}
    }
   };

   const createProduct = async(name, description, price, stock_quantity, unit, brand, category_id, image_url, alt_text) => {
    try{
        const api = await axios.post(`${url}/products/createProduct`,{name, description, price, stock_quantity, unit, brand, category_id, image_url, alt_text},{
            headers:{"Content-Type": "application/json", Authorization: `Bearer ${token || localStorage.getItem('token') || []}`}
        });
        return {products:api.data.products, message: api.data.message || "Product create Successfully"}
    }catch(error){
        return{message: error.response?.data?.error || "Failed to create product"}
    }
   };

   const updateProduct = async(id) =>{
    try{
        const api = await axios.put(`${url}/products/${id}`,{
            headers: {"Content-Type" : "application/json", Authorization: `Bearer ${token || localStorage.getItem('token') || ''}` }
        });
        return {products: api.data.products, message:api.data.message || "Product updated Successfully"};
    }catch(error){
        return{message: error.response?.data?.error || "Failed to update product"};
    }
   };

   const deleteProduct = async(id) =>{
    try {
        const api = await axios.delete(`${url}/products/${id}`, {
            headers: {"Content-Type": "application/json", Authorization: `Bearer ${token || localStorage.getItem('token') || ''}`}
        });
        return {products: api.data.products || "Product deleted successfully"};
    }catch(error){
        return{message: error.response?.data?.error || "Failed to delete product"}
    }
   };
   
   const adminRegister = async(username, email, password, full_name, role) => {
    try {
        const api = await axios.post(`${url}/admin/register`, {username, email, password, full_name, role}, {
            headers: {"Content-Type": "application/json"}
        });
        return {message:api.data.message || "Registered Successfully as"};
    }catch(error){
        return{message: error.response?.data?.error || "Registration error"}
    }
   };
const loginAdmin = async (username, password) => {
  try {
    const res = await axios.post(
      `${url}/admin/login`,
      { username, password },
      { headers: { "Content-Type": "application/json" } }
    );

    settoken(res.data.token);
    setisauth(true);
    setuser(res.data.admin);

    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.admin));
    localStorage.setItem("role", "admin");

    return {
      success: true,
      message: res.data.message,
      admin: res.data.admin
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Invalid admin credentials"
    };
  }
};


   const Registeruser = async (username, email, password) => {
  try {
    const api = await axios.post(
      `${url}/users/register`,
      { username, email, password },
      { headers: { "Content-Type": "application/json" } }
    );

    settoken(api.data.token);
    setuser(api.data.user);
    setisauth(true);

    localStorage.setItem("token", api.data.token);
    localStorage.setItem("userType", "user");
    localStorage.setItem("user", JSON.stringify(api.data.user));

    return {
      success: true,
      message: api.data.message
    };

  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Registration failed"
    };
  }
};


  const loginUser = async (email, password) => {
  try {
    const res = await axios.post(
      `${url}/users/login`,
      { email, password },
      { headers: { "Content-Type": "application/json" } }
    );

    if (res.data.success) {
      settoken(res.data.token);
      setisauth(true);
      setuser(res.data.user);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      localStorage.setItem("role", "user");

      return res.data;
    }
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Invalid email or password"
    };
  }
};


   const getUserProfile = async () => {
  try {
    const api = await axios.get(`${url}/users/profile`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token || localStorage.getItem("token") || ""}`
      }
    });

    return {
      success: true,
      user: api.data.user
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Failed to fetch user profile"
    };
  }
};


   const updateProfile = async(username, email) => {
    try{
    const api = await axios.put(`${url}/users/profile`, {username, email},{
        headers:{"Content-Type": "application/json", Authorization: `Bearer ${token || localStorage.getItem('token') || ''}`
        }    
    });
    setuser(api.data.user);
    localStorage.getItem("user", JSON.stringify(api.data.user));
    return {user: api.data.user, message:api.data.message || "Profile updated Successfully"};
   }catch (error){
    return {message:error.response?.data?.error || "Failed to update profile"};
   }
}

const deleteUser = async (id) => {
    try {
        const api = await axios.delete(`${url}/admin/users/${id}`,{
            headers:{"Content-Type": "application/json", Authorization: `Bearer ${token || localStorage.getItem('token') || ''}`}
        });
        return{message:api.data.message || "User deleted"};
    }catch(error){
        return{message: error.response?.data?.error || "Failed to delete user"};
    }
};

const addToCart = async(product_id, quantity) => {
    try {
        const api = await axios.post(`${url}/cart`, {product_id, quantity},{
            headers:{"Content-Type": "application/json", Authorization: `Bearer ${token || localStorage.getItem('token') || ''}`}
        });
        setreload(!reload);
        return{ message:api.data.message || "Added to cart" };
    }catch(error){
        return {message:error.response?.data?.error || "Failed to add cart"};    
    }
};

const fetchCart = async () => {
    try {
        const api = await axios.get(`${url}/cart`, {
            headers: {  "Content-Type": "application/json", Authorization: `Bearer ${token || localStorage.getItem('token') || ''}`}
        });
        return {cart:api.data.cart || []};
    }catch(error){
        return {message: error.response?.data?.error || "Failed to fetch cart"};
    }
};

const updateCartItem = async(id, quantity) =>{
    try {
        const api = await axios.put( `${url}/cart/${id}`,{ quantity },{
          headers: {"Content-Type": "application/json", Authorization: `Bearer ${token || localStorage.getItem('token') || ''}`}
        });
        setreload(!reload);
        return{message: api.data.message || "Cart updated"};
    }catch(error){
        return {message: error.response?.data?.error || "Failed to update cart" }
    }
};
 
const deleteCartItem = async(id) =>{
try {
    const api = await axios.delete(`${url}/cart/${id}`, {
        headers: {"Content-Type": "application/json",Authorization: `Bearer ${token || localStorage.getItem('token') || ''}`}
      });
      setreload(!reload);
      return{message:api.data.message || "deleted Successfully"};
}catch(error){
    return{message: error.response?.data?.error || "Failed to remove from cart"};
}
};

const placeOrder = async(customer_name, email,phone,address,city,state,pincode) => {
    try{
        const api = await axios.post( `${url}/orders`,{customer_name, email,phone,address,city,state,pincode},{
            headers:{"Content-Type": "application/json", Authorization: `Bearer ${token || localStorage.getItem('token') || ''}`}
        });
        setreload(!reload);
         return {orderid:api.data.orderid, message:api.data.message || "Order placed successfully"};

    }catch(error){
        return{message: error.response?.data?.error || "Failed to place order" };
    }
};

const fetchUserOrders = async () => {
  try {
    const api = await axios.get(`${url}/orders`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token || localStorage.getItem("token") || ""}`
      }
    });

    return {
      success: true,
      orders: api.data.orders || []
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.error || "Failed to fetch orders"
    };
  }
};


const fetchorderDetails = async(id) => {
    try {
        const api = await axios.get(`${url}/orders/${id}`, {
        headers: {"Content-Type": "application/json", Authorization: `Bearer ${token || localStorage.getItem('token') || ''}`}
      });
      return{order: api.data.order, item:api.data.item};
    }catch(error){
        return{message: error.response?.data?.error || "Failed to fetch order details"};
    }
};

const createInquiry = async(customer_name, email,phone,message,product_id) => {
    try {
        const api = await axios.post(`${url}/inquiries/`,{ customer_name, email, phone, product_id, message },{
             headers: { "Content-Type": "application/json" } 
            });
            return{message: api.data.message || "Inquiry create Successfully"};
    }catch(error){
        return { message: error.response?.data?.error || "Failed to send inquiry"};
    }
};

const fetchInquiries = async() =>{
    try {
        const api = await axios.get(`${url}/inquiries`, {
        headers: {"Content-Type": "application/json",Authorization: `Bearer ${token || localStorage.getItem('token') || ''}`}
      });
      return{inquiries: api.data.inquiries || []};
    }catch(error){
        return{message: error.response?.data?.error || "Failed to fetch inquiries" };
    }
};

const updateinquiry = async(status, id) => {
    try {
        const api = await axios.put(`${url}/inquiries/${id}`,{ status },{
          headers: {"Content-Type": "application/json", Authorization: `Bearer ${token || localStorage.getItem('token') || ''}`}
        });
        return { message: api.data.message || "Status updated"};
    }catch(error){
        return {message: error.response?.data?.error || "Failed to update inquiry"};
    }
};

const deleteinquiry = async (id) => {
    try{
        const api = await axios.delete(`${url}/inquiries/${id}`, {
        headers: { "Content-Type": "application/json",Authorization: `Bearer ${token || localStorage.getItem('token') || ''}` }
      });
      return { message: api.data.message || "Inquiry deleted" }
    }catch(error){
        return{message: error.response?.data?.error || "Failed to delete inquiry" };
    }
};

const getAdminstats = async() => {
    try {
        const api = await axios.get(`${url}/admin/stats`, {
        headers: {"Content-Type": "application/json", Authorization: `Bearer ${token || localStorage.getItem('token') || ''}`}
      });
      return {stats: api.data.stats}
    }catch(error){
        return {message: error.response?.data?.error || "Failed to fetch stats"};
    }
};

const getallUsers = async() => {
    try {
        const api = await axios.get(`${url}/admin/users`, {
        headers: {"Content-Type": "application/json", Authorization: `Bearer ${token || localStorage.getItem('token') || ''}`}
      });
      return {users: api.data.users || []};
    }catch(error){
        return{message: error.response?.data?.error || "Failed to fetch users" };
    }
}

const getallOrders = async () =>{
    try {
        const api = await axios.get(`${url}/admin/orders`, {
        headers: {"Content-Type": "application/json", Authorization: `Bearer ${token || localStorage.getItem('token') || ''}`}
      });
      return{orders: api.data.orders || []};
    }catch(error){
        return {message:error.response?.data?.error || "Fialed to fetch orders"};
    }
};

const updateOrderStatus = async (id, status) => {
    try {
        const api = await axios.put(`${url}/admin/orders/${id}`,{ status },{
          headers: {"Content-Type": "application/json", Authorization: `Bearer ${token || localStorage.getItem('token') || ''}`}
        });
        return {order: api.data.order, message: api.data.message || "Order status updated"};
    }catch(error){
        return {message: error.response?.data?.error || "Failed to update order status" };
    }
};

const logoutUser = () => {
  settoken("");
  setisauth(false);
  setuser(null);
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  localStorage.removeItem("userType");
  setreload(prev => !prev); // Toggle reload properly
  
  return { success: true, message: "Logged out" };
};


   return (
   <AppContext.Provider
   value={{
    token,
    isauth,
    user,
    reload,
    setreload,
    fetchAllCategories,
    categoryById,
    createCategory,
    updateCategory,
    deleteCategory,
    fetchAllProducts,
    fetchProductById,
    searchProduct,
    createProduct,
    updateProduct,
    deleteProduct, 
    adminRegister,
    loginAdmin,
    Registeruser,
    loginUser,
    getUserProfile,
    updateProfile,
    deleteUser,
    addToCart,
    fetchCart,
    updateCartItem,
    deleteCartItem,
    placeOrder,
    fetchUserOrders,
    fetchorderDetails,
    createInquiry,
    fetchInquiries,
    updateinquiry,
    deleteinquiry,
    getAdminstats,
    getallUsers,
    getallOrders,
    updateOrderStatus,
    logoutUser
   }}
   
   >
   {children}
   </AppContext.Provider>
   );
}

export default AppState;