import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import logo from "../../public/Shani.jpeg";  // Make sure this path is correct
import { AppContext } from "../Context/App_Context.jsx";
import CategoryCard from "../Component/CategoryCard.jsx";
import ProductCard from "../Component/ProductCard.jsx";
import LoadingSpinner from "../Component/Loadspin.jsx";
import SearchBar from "../Component/Search.jsx";

function Home() {
  const { fetchAllCategories, fetchAllProducts } = useContext(AppContext);

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const categoriesResult = await fetchAllCategories();
      if (categoriesResult?.category) {
        setCategories(categoriesResult.category);
        console.log("CATEGORY RESULT:", categoriesResult);

      }
      const productResult = await fetchAllProducts();
      if (productResult?.products) {
        setProducts(productResult.products.slice(0, 6));
      }

      setLoading(false);
    };

    loadData();
  }, [fetchAllCategories, fetchAllProducts]);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <>
    <div style={{backgroundImage:'url(https://www.transparenttextures.com/patterns/always-grey.png)'}}>
      <section className=" text-white py-5" style={{backgroundColor: 'rgba(0, 123, 255, 0.5)' }}>
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-6 text-center text-lg-start">
              <h1 className="fw-bold mb-2 display-5">ShaneKrupa Traders</h1>
              <p className="fs-6 mb-1">Premium Building Materials Since 2021</p>
              <p className="small mb-4">Cement, steel, tiles, bricks & construction materials</p>

              <div className="d-flex gap-3 justify-content-center justify-content-lg-start">
                <Link to="/products" className="btn btn-light px-4 py-2">Browse Products</Link>
                <Link to="/contact" className="btn btn-outline-light px-4 py-2">Contact Us</Link>
              </div>
            </div>
            <div className="col-lg-6 text-center d-none d-lg-block">
              <img
                src={logo}
                alt="ShaneKrupa Traders Shop"
                className="img-fluid rounded-4 shadow"
                style={{ maxHeight: "300px", objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </section>
      <section className="py-4 bg-light">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-8 text-center">
              <h4 className="fw-bold mb-3">Find What You Need</h4>
              <SearchBar />
            </div>
          </div>
        </div>
      </section>
      <section className="py-5">
        <div className="container">
          <div className="row text-center g-4">
            <div className="col-md-4">
              <h1 className="display-4 text-primary">📍</h1>
              <h4 className="fw-bold">Our Location</h4>
              <p>ShaniKrupa Traders, Sonai, Newasa (414603),<br />Ahilyanagar, Maharashtra</p>
            </div>
            <div className="col-md-4">
              <h1 className="display-4 text-primary">📞</h1>
              <h4 className="fw-bold">Call Us</h4>
              <p>+91 98765 43210</p>
            </div>
            <div className="col-md-4">
              <h1 className="display-4 text-primary">✓</h1>
              <h4 className="fw-bold">5+ Years</h4>
              <p>Industry Experience</p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center fw-bold mb-5">Shop by Category</h2>

          {categories.length > 0 ? (
            <div className="row g-4">
              {categories.map((category) => (
                <div className="col-6 col-md-4 col-lg-3" key={category.id}>
                  <CategoryCard category={category} />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted">No categories available yet.</p>
          )}
        </div>
      </section>
      <section className="py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-5">Featured Products</h2>

          {products.length > 0 ? (
            <>
              <div className="row g-4">
                {products.map((product) => (
                  <div className="col-6 col-md-4 col-lg-3" key={product.id}>
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>

              <div className="text-center mt-5">
                <Link to="/products" className="btn btn-primary btn-lg px-5">
                  View All Products →
                </Link>
              </div>
            </>
          ) : (
            <p className="text-center text-muted">No products available yet.</p>
          )}
        </div>
      </section>
      <section className="bg-primary text-white py-5">
        <div className="container">
          <div className="row text-center">
            <div className="col-6 col-md-3">
              <h2 className="fw-bold display-5">5+</h2>
              <p className="mb-0">Years</p>
            </div>
            <div className="col-6 col-md-3">
              <h2 className="fw-bold display-5">5000+</h2>
              <p className="mb-0">Customers</p>
            </div>
            <div className="col-6 col-md-3">
              <h2 className="fw-bold display-5">10+</h2>
              <p className="mb-0">Product Categories</p>
            </div>
            <div className="col-6 col-md-3">
              <h2 className="fw-bold display-5">24/7</h2>
              <p className="mb-0">Support</p>
            </div>
          </div>
        </div>
      </section>
      </div>
    </>
  );
}

export default Home;

// import React, { useContext, useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import logo from "../../public/Shani.jpeg";
// import { AppContext } from "../Context/App_Context.jsx";
// import CategoryCard from "../Component/CategoryCard.jsx";
// import ProductCard from "../Component/ProductCard.jsx";
// import LoadingSpinner from "../Component/Loadspin.jsx";
// import SearchBar from "../Component/Search.jsx";

// function Home() {
//   const { fetchAllCategories, fetchAllProducts } = useContext(AppContext);
//   const [categories, setCategories] = useState([]);
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const loadData = async () => {
//       const categoriesResult = await fetchAllCategories();
//       if (categoriesResult.success) {
//         setCategories(categoriesResult.categories); }

//       const productResult = await fetchAllProducts();
//       if (productResult.success){
//          setProducts(productResult.products.slice(0, 6)); }

//       setLoading(false);
//     };
//     loadData();
//   }, [fetchAllCategories, fetchAllProducts]);

//   if (loading) 
//     return 
//   <LoadingSpinner />;

//   return (
//     <>
//       <section className="bg-primary text-white py-5">
//   <div className="container">
//     <div className="row align-items-center g-4">
//       <div className="col-lg-6 text-center text-lg-start">
//         <h1 className="fw-bold mb-2 display-5">ShaneKrupa Traders </h1>
//     <p className="fs-6 mb-1"> Premium Building Materials Since 2021</p>
//    <p className="small mb-4"> Cement, steel, tiles, bricks & construction materials </p>

//         <div className="d-flex gap-3 justify-content-center justify-content-lg-start">
//           <Link to="/products" className="btn btn-light px-4"> Browse Products </Link>
//           <Link to="/contact" className="btn btn-outline-light px-4"> Contact Us</Link>
//         </div>
//       </div>
//       <div className="col-lg-6 text-center d-none d-lg-block">
//         <img
//           src={logo}
//           alt="ShaneKrupa Traders Shop"
//           className="img-fluid rounded-4 shadow"
//           style={{ maxHeight: "280px", objectFit: "cover" }}
//         />
//       </div>
//     </div>
//   </div>
// </section>
     
//      <section className="py-4 bg-light">
//   <div className="container">
//     <div className="row justify-content-center">
//       <div className="col-md-8 text-center">
//         <h4 className="fw-bold mb-3"> Find What You Need</h4>
//     <SearchBar />
//       </div>
//     </div>
//   </div>
// </section>

//       <section className="py-5">
//         <div className="container">
//           <div className="row text-center g-4">
//             <div className="col-md-4">
//               <h1>📍</h1>
//               <h4 className="fw-bold">Our Location</h4>
//               <p> ShaniKrupa Traders, Sonai, Newasa(414603), Ahilyanagar, Maharashtra</p>
//             </div>
//             <div className="col-md-4">
//               <h1>📞</h1>
//               <h4 className="fw-bold">Call Us</h4>
//               <p>+91 98765 43210</p>
//             </div>
//             <div className="col-md-4">
//               <h1>✓</h1>
//               <h4 className="fw-bold">5+ Years</h4>
//               <p>Industry Experience</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="py-5 bg-light">
//         <div className="container">
//           <h2 className="text-center fw-bold mb-4">Shop by Category</h2>
//           <div className="row g-4">
//             {categories.map((categories) => (
//               <div className="col-6 col-md-3" key={categories.id}>
//                 <CategoryCard category={categories} />
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       <section className="py-5">
//         <div className="container">
//           <h2 className="text-center fw-bold mb-4">Featured Products</h2>
//           <div className="row g-4">
//             {products.map((products) => (
//               <div className="col-md-4" key={products.id}>
//                 <ProductCard product={products} />
//               </div>
//             ))}
//           </div>

//           <div className="text-center mt-4">
//             <Link to="/products" className="btn btn-primary btn-lg">
//               View All Products →
//             </Link>
//           </div>
//         </div>
//       </section>
//       <section className="bg-primary text-white py-5">
//         <div className="container">
//           <div className="row text-center">
//             <div className="col-6 col-md-3">
//               <h2 className="fw-bold">5+</h2>
//               <p>Years</p>
//             </div>
//             <div className="col-6 col-md-3">
//               <h2 className="fw-bold">5000+</h2>
//               <p>Customers</p>
//             </div>
//             <div className="col-6 col-md-3">
//               <h2 className="fw-bold">10+</h2>
//               <p>Products</p>
//             </div>
//             <div className="col-6 col-md-3">
//               <h2 className="fw-bold">24/7</h2>
//               <p>Support</p>
//             </div>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }

// export default Home;


//import React, { useContext, useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import logo from "../../public/Shani.jpeg";
// import { AppContext } from "../Context/App_Context.jsx";
// import CategoryCard from "../Component/CategoryCard.jsx";
// import ProductCard from "../Component/ProductCard.jsx";
// import LoadingSpinner from "../Component/Loadspin.jsx";
// import SearchBar from "../Component/Search.jsx";

// function Home() {
//   const { fetchAllCategories, fetchAllProducts } = useContext(AppContext);

//   const [categories, setCategories] = useState([]);
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const loadData = async () => {
//       const catRes = await fetchAllCategories();
//       if (catRes?.success) setCategories(catRes.categories);

//       const prodRes = await fetchAllProducts();
//       if (prodRes?.success) setProducts(prodRes.products.slice(0, 6));

//       setLoading(false);
//     };

//     loadData();
//   }, []);

//   if (loading) {
//     return <LoadingSpinner />;
//   }

//   return (
//     <>
//       {/* HERO SECTION */}
//       <section className="bg-primary text-white py-5">
//         <div className="container">
//           <div className="row align-items-center g-4">
//             <div className="col-md-6">
//               <h1 className="fw-bold display-5">ShaneKrupa Traders</h1>
//               <p className="fs-5 mb-1">Premium Building Materials Since 2021</p>
//               <p>Cement, steel, tiles, bricks & construction materials</p>

//               <div className="d-flex gap-3 mt-3">
//                 <Link to="/products" className="btn btn-light btn-lg">
//                   Browse Products
//                 </Link>
//                 <Link to="/contact" className="btn btn-outline-light btn-lg">
//                   Contact Us
//                 </Link>
//               </div>
//             </div>

//             <div className="col-md-6 text-center d-none d-md-block">
//               <img
//                 src={logo}
//                 alt="Shop"
//                 className="img-fluid rounded-4 shadow"
//               />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* SEARCH */}
//       <section className="py-5 bg-light">
//         <div className="container text-center">
//           <h2 className="fw-bold mb-4">Find What You Need</h2>
//           <SearchBar />
//         </div>
//       </section>

//       {/* CATEGORIES */}
//       <section className="py-5">
//         <div className="container">
//           <h3 className="fw-bold mb-4 text-center">Categories</h3>
//           <div className="row g-4">
//             {categories.map((cat) => (
//               <div className="col-6 col-md-4 col-lg-3" key={cat.id}>
//                 <CategoryCard category={cat} />
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* FEATURED PRODUCTS */}
//       <section className="py-5 bg-light">
//         <div className="container">
//           <h3 className="fw-bold mb-4 text-center">Featured Products</h3>
//           <div className="row g-4">
//             {products.map((product) => (
//               <div className="col-6 col-md-4 col-lg-3" key={product.id}>
//                 <ProductCard product={product} />
//               </div>
//             ))}
//           </div>

//           <div className="text-center mt-4">
//             <Link to="/products" className="btn btn-primary">
//               View All Products
//             </Link>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }

// export default Home;