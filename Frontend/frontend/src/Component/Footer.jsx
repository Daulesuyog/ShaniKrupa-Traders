import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-dark text-light">
      <div className="container py-5">
        <div className="row">

          {/* About */}
          <div className="col-12 col-md-6 col-lg-3 mb-4">
            <h5 className="fw-bold mb-3">ShaneKrupa Traders</h5>
            <p className="text-secondary">
              Premium building materials since 2021. Cement, steel, tiles, and more.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-12 col-md-6 col-lg-3 mb-4">
            <h5 className="fw-bold mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/" className="text-secondary text-decoration-none hover-link">
                  Home
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/products" className="text-secondary text-decoration-none">
                  Products
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/contact" className="text-secondary text-decoration-none">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="col-12 col-md-6 col-lg-3 mb-4">
            <h5 className="fw-bold mb-3">Categories</h5>
            <ul className="list-unstyled text-secondary">
              <li className="mb-2">Cement</li>
              <li className="mb-2">Steel & Iron</li>
              <li className="mb-2">Tiles</li>
              <li className="mb-2">Bricks</li>
               <li className="mb-2">Paints</li>
                <li className="mb-2">Plumbing</li>
                 <li className="mb-2">Hardware</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-12 col-md-6 col-lg-3 mb-4">
            <h5 className="fw-bold mb-3">Contact</h5>
            <ul className="list-unstyled text-secondary">
              <li className="mb-2">📍 ShaniKrupa Traders, Sonai, Newasa(414603), Ahilyanagar, Maharashtra</li>
              <li className="mb-2">📞 +91 98765 43210</li>
              <li className="mb-2">📧 info@shanekrupatradersgmail.com</li>
              <li className="mb-2">🕒 Mon–Sat: 9AM – 7PM</li>
            </ul>
          </div>

        </div>

        {/* Bottom */}
        <hr className="border-secondary" />

        <div className="text-center text-secondary">
          <p className="mb-0">
            © 2026 ShaneKrupa Traders. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
