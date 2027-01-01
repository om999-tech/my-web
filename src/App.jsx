import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Home from "./pages/Home";
import Download from "./pages/Download";
import Products from "./pages/Products";
import Contact from "./pages/Contact";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProductDetails from "./pages/ProductDetails";
import ERP from "./pages/product/ERP";
import Billing from "./pages/product/Billing";
import MockTest from "./pages/product/MockTest";

const basename = import.meta.env.PROD ? "/my-web" : "";

/* start each page at the top when the route changes */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function App() {
  return (
    <BrowserRouter basename={basename}>
      <ScrollToTop />
      <Navbar />

      <Routes>
        {/* DEFAULT HOME ROUTE (FIXED) */}
        <Route index element={<Home />} />

        <Route path="products" element={<Products />} />
        <Route path="download" element={<Download />} />
        <Route path="contact" element={<Contact />} />

        <Route path="products/:id" element={<ProductDetails />} />
        <Route path="products/erp" element={<ERP />} />
        <Route path="products/billing" element={<Billing />} />
        <Route path="products/mocktest" element={<MockTest />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;