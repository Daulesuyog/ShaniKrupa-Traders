import React, { useContext, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AppContext } from "../Context/App_Context.jsx";
import ProductCard from "../Component/ProductCard.jsx";
import LoadingSpinner from "../Component/Loadspin.jsx";

function Products() {
  const { fetchAllProducts, fetchAllCategories, searchProduct } =
    useContext(AppContext);

  const [searchParams] = useSearchParams();
  const categoryFromURL = searchParams.get("category");

  const [allProducts, setAllProducts] = useState([]);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [selectedCategory, setSelectedCategory] = useState(
    categoryFromURL || "all"
  );
  const [priceFilter, setPriceFilter] = useState("all");
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);

      const catRes = await fetchAllCategories();
      if (catRes?.category) setCategories(catRes.category);

      const prodRes = await fetchAllProducts();
      if (prodRes?.products) {
        setAllProducts(prodRes.products);
        setProducts(prodRes.products);
      }

      setLoading(false);
    };

    loadData();
  }, [fetchAllCategories, fetchAllProducts]);

  useEffect(() => {
    if (categoryFromURL && allProducts.length > 0) {
      const filtered = allProducts.filter(
        (p) => p.category_id?.toString() === categoryFromURL
      );
      setProducts(filtered);
      setSelectedCategory(categoryFromURL);
    }
  }, [categoryFromURL, allProducts]);

  const handleCategoryChange = (value) => {
    setSelectedCategory(value);
    setSearchText("");

    if (value === "all") {
      setProducts(allProducts);
    } else {
      const filtered = allProducts.filter(
        (p) => p.category_id?.toString() === value
      );
      setProducts(filtered);
    }
  };


  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchText.trim()) return;

    setLoading(true);
    setSelectedCategory("all");

    const res = await searchProduct(searchText);
    if (res?.products) {
      setProducts(res.products);
    } else {
      setProducts([]);
    }
    setLoading(false);
  };

  const filteredProducts = products.filter((p) => {
    if (priceFilter === "under100") return p.price < 100;
    if (priceFilter === "100-500") return p.price >= 100 && p.price <= 500;
    if (priceFilter === "above500") return p.price > 500;
    return true;
  });

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container py-5">
      <h1 className="fw-bold mb-3">Products</h1>

   
      <form className="row mb-4" onSubmit={handleSearch}>
        <div className="col-md-10">
          <input
            type="text"
            className="form-control"
            placeholder="Search cement, steel, tiles..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </div>
        <div className="col-md-2 d-grid">
          <button className="btn btn-primary">Search</button>
        </div>
      </form>

      <div className="row">
 
        <div className="col-md-3 mb-4">
          <div className="card shadow-sm sticky-top" style={{ top: "90px" }}>
            <div className="card-body">
              <h5 className="fw-bold mb-3">Categories</h5>

              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  checked={selectedCategory === "all"}
                  onChange={() => handleCategoryChange("all")}
                />
                <label className="form-check-label">All</label>
              </div>

              {categories.map((cat) => (
                <div className="form-check" key={cat.id}>
                  <input
                    className="form-check-input"
                    type="radio"
                    checked={selectedCategory === cat.id.toString()}
                    onChange={() =>
                      handleCategoryChange(cat.id.toString())
                    }
                  />
                  <label className="form-check-label">{cat.name}</label>
                </div>
              ))}

              <hr />

              <h5 className="fw-bold mb-3">Price</h5>
              {[
                ["all", "All"],
                ["under100", "Under ₹100"],
                ["100-500", "₹100 – ₹500"],
                ["above500", "Above ₹500"],
              ].map(([value, label]) => (
                <div className="form-check" key={value}>
                  <input
                    className="form-check-input"
                    type="radio"
                    checked={priceFilter === value}
                    onChange={() => setPriceFilter(value)}
                  />
                  <label className="form-check-label">{label}</label>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-md-9">
          {filteredProducts.length > 0 ? (
            <div className="row g-4">
              {filteredProducts.map((product) => (
                <div className="col-6 col-md-4" key={product.id}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          ) : (
            <div className="alert alert-info text-center p-5">
              No products found
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Products;




// import React, { useContext, useEffect, useState } from "react";
// import { AppContext } from "../Context/App_Context.jsx";
// import ProductCard from "../Component/ProductCard.jsx";
// import LoadingSpinner from "../Component/Loadspin.jsx";

// function Products() {
//   const { fetchAllProducts, fetchAllCategories, searchProduct } = useContext(AppContext);

//   const [allProducts, setAllProducts] = useState([]);
//   const [products, setProducts] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [selectedCategory, setSelectedCategory] = useState("all");
//   const [priceFilter, setPriceFilter] = useState("all");
//   const [searchText, setSearchText] = useState("");
//   const [loading, setLoading] = useState(true);

//   // Initial load: fetch categories + all products
//   useEffect(() => {
//     const loadData = async () => {
//       setLoading(true);

//       try {
//         // Fetch categories
//         const categoryResult = await fetchAllCategories();
//         if (categoryResult?.category) {
//           setCategories(categoryResult.category);
//         }

//         // Fetch all products
//         const productResult = await fetchAllProducts();
//         if (productResult?.products) {
//           setAllProducts(productResult.products);
//           setProducts(productResult.products);
//         } else {
//           setAllProducts([]);
//           setProducts([]);
//         }
//       } catch (error) {
//         console.error("Error loading data:", error);
//         setAllProducts([]);
//         setProducts([]);
//       }

//       setLoading(false);
//     };

//     loadData();
//   }, [fetchAllCategories, fetchAllProducts]);

//   // Handle category filter
//   const handleCategoryChange = (value) => {
//     setSelectedCategory(value);
//     setSearchText(""); // Clear search when changing category

//     if (value === "all") {
//       setProducts(allProducts);
//     } else {
//       const filtered = allProducts.filter(
//         (p) => p.category_id === parseInt(value) // Ensure number comparison
//       );
//       setProducts(filtered);
//     }
//   };

//   // Handle search form submit
//   const handleSearch = async (e) => {
//     e.preventDefault();
//     if (!searchText.trim()) return;

//     setLoading(true);
//     setSelectedCategory("all"); // Reset category filter on search

//     const result = await searchProduct(searchText);
//     if (result?.products) {
//       setAllProducts(result.products); // Optional: treat search as new base
//       setProducts(result.products);
//     } else {
//       setProducts([]);
//     }

//     setLoading(false);
//   };

//   // Apply price filter
//   const filteredProducts = products.filter((p) => {
//     if (priceFilter === "under100") return p.price < 100;
//     if (priceFilter === "100-500") return p.price >= 100 && p.price <= 500;
//     if (priceFilter === "above500") return p.price > 500;
//     return true; // "all"
//   });

//   if (loading) return <LoadingSpinner />;

//   return (
//     <div className="container py-5">
//       <h1 className="fw-bold mb-3">Products</h1>

//       {/* Search Form */}
//       <form className="row mb-4" onSubmit={handleSearch}>
//         <div className="col-md-10">
//           <input
//             type="text"
//             className="form-control"
//             placeholder="Search cement, steel, tiles..."
//             value={searchText}
//             onChange={(e) => setSearchText(e.target.value)}
//           />
//         </div>
//         <div className="col-md-2 d-grid">
//           <button type="submit" className="btn btn-primary">
//             Search
//           </button>
//         </div>
//       </form>

//       <div className="row">
//         {/* Filters Sidebar */}
//         <div className="col-md-3 mb-4">
//           <div className="card shadow-sm sticky-top" style={{ top: "90px" }}>
//             <div className="card-body">
//               <h5 className="fw-bold mb-3">Categories</h5>

//               <div className="form-check">
//                 <input
//                   className="form-check-input"
//                   type="radio"
//                   name="category"
//                   id="category-all"
//                   checked={selectedCategory === "all"}
//                   onChange={() => handleCategoryChange("all")}
//                 />
//                 <label className="form-check-label" htmlFor="category-all">
//                   All
//                 </label>
//               </div>

//               {categories.map((category) => (
//                 <div className="form-check" key={category.id}>
//                   <input
//                     className="form-check-input"
//                     type="radio"
//                     name="category"
//                     id={`category-${category.id}`}
//                     checked={selectedCategory === category.id.toString()}
//                     onChange={() => handleCategoryChange(category.id.toString())}
//                   />
//                   <label className="form-check-label" htmlFor={`category-${category.id}`}>
//                     {category.name}
//                   </label>
//                 </div>
//               ))}

//               <hr />

//               <h5 className="fw-bold mb-3">Price</h5>
//               {[
//                 ["all", "All"],
//                 ["under100", "Under ₹100"],
//                 ["100-500", "₹100 – ₹500"],
//                 ["above500", "Above ₹500"],
//               ].map(([value, label]) => (
//                 <div className="form-check" key={value}>
//                   <input
//                     className="form-check-input"
//                     type="radio"
//                     name="price"
//                     id={`price-${value}`}
//                     checked={priceFilter === value}
//                     onChange={() => setPriceFilter(value)}
//                   />
//                   <label className="form-check-label" htmlFor={`price-${value}`}>
//                     {label}
//                   </label>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Product Grid */}
//         <div className="col-md-9">
//           {filteredProducts.length > 0 ? (
//             <div className="row g-4">
//               {filteredProducts.map((product) => (
//                 <div className="col-6 col-md-4" key={product.id}>
//                   <ProductCard product={product} />
//                 </div>
//               ))}
//             </div>
//           ) : (
//             <div className="alert alert-info text-center p-5">
//               No products found
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Products;





// import React, { useContext, useEffect, useState } from "react";
// import { AppContext } from "../Context/App_Context.jsx";
// import ProductCard from "../Component/ProductCard.jsx";
// import LoadingSpinner from "../Component/Loadspin.jsx";

// function Products() {
//   const {fetchAllProducts, fetchAllCategories, searchProduct } = useContext(AppContext);
//   const [allProducts, setAllProducts] = useState([]);
//   const [products, setProducts] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [selectedCategory, setSelectedCategory] = useState("all");
//   const [priceFilter, setPriceFilter] = useState("all");
//   const [searchText, setSearchText] = useState("");
//   const [searchQuery, setSearchQuery] = useState("");
//   const [loading, setLoading] = useState(true);


//   useEffect(() => {
//     const loadData = async () => {
//       setLoading(true);

//       const categoryResult = await fetchAllCategories();
//       if (categoryResult?.category){ 
//         setCategories(categoryResult.category);
//       }

//       let productResult;
//       if(searchQuery.trim() !== ""){
//         productResult = await searchProduct(searchQuery);
//       }else{
//         productResult = await fetchAllProducts();
//       }

//       if(productResult?.products){
//         searchProduct (productResult.products)
//       }
//        setLoading(false);
//     };
//   loadData();
//   }, [searchQuery,fetchAllCategories, fetchAllProducts, searchProduct]);

//   const handleCategoryChange = (value) => {   //category filter
//     setSelectedCategory(value);
//     setSearchText("");

//     if (value === "all") {
//       setProducts(allProducts);
//     } else {
//       const filtered = allProducts.filter(
//         (p) => p.category_id?.toString() === value
//       );
//       setProducts(filtered);
//     }
//   };                                        //end


//   const handleSearch = async (e) => {
//     e.preventDefault();
//     if (!searchText.trim()) return;
//      setLoading(true);
//      setSelectedCategory("all");
//      const result = await searchProduct(searchText);
//     if (result?.products) {
//       setProducts(result.products);
//     }
//      setLoading(false);
//   };

//   const filteredProducts = products.filter((p) => {
//     if (priceFilter === "under100") return p.price < 100;
//     if (priceFilter === "100-500")
//       return p.price >= 100 && p.price <= 500;
//     if (priceFilter === "above500") return p.price > 500;
//     return true;
//   });

//   if (loading) return <LoadingSpinner />;

//   return (
//     <div className="container py-5">
//       <h1 className="fw-bold mb-3">Products</h1>

//       <form className="row mb-4" onSubmit={handleSearch}>
//         <div className="col-md-10">
//           <input type="text" className="form-control" placeholder="Search cement, steel, tiles..."
//             value={searchText} onChange={(e) => setSearchText(e.target.value)} />
//         </div>
//         <div className="col-md-2 d-grid">
//           <button className="btn btn-primary">Search</button>
//         </div>
//       </form>

//       <div className="row">
//         <div className="col-md-3 mb-4">
//           <div className="card shadow-sm sticky-top" style={{ top: "90px" }}>
//             <div className="card-body">
//               <h5 className="fw-bold mb-3">Categories</h5>

//               <div className="form-check">
//                 <input className="form-check-input" type="radio" checked={selectedCategory === "all"} onChange={() => handleCategoryChange("all")} />
//                 <label className="form-check-label">All</label>
//               </div>
//                  {categories.map((category) => (
//                 <div className="form-check" key={category.id}>
//                   <input
//                     className="form-check-input"
//                     type="radio"
//                     checked={selectedCategory === category.id.toString()}
//                     onChange={() =>
//                       handleCategoryChange(categories.id.toString())
//                     }
//                   />
//                   <label className="form-check-label">{category.name}</label>
//                 </div>
//               ))}

//               <hr />

//               <h5 className="fw-bold mb-3">Price</h5>
//               {[ ["all", "All"],
//                 ["under100", "Under ₹100"],
//                 ["100-500", "₹100 – ₹500"],
//                 ["above500", "Above ₹500"],
//               ].map(([value, label]) => (
//                 <div className="form-check" key={value}>
//                   <input
//                     className="form-check-input"
//                     type="radio"
//                     checked={priceFilter === value}
//                     onChange={() => setPriceFilter(value)}
//                   />
//                   <label className="form-check-label">{label}</label>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//         <div className="col-md-9">
//           {filteredProducts.length > 0 ? (
//             <div className="row g-4">
//               {filteredProducts.map((product) => (
//                 <div className="col-6 col-md-4" key={product.id}>
//                   <ProductCard product={product} />
//                 </div>
//               ))}
//             </div>
//           ) : (
//             <div className="alert alert-info text-center">
//               No products found
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Products;


