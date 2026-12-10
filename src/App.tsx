import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "@/components/site/Layout";
import { GROUPS, PRODUCTS, groupPath, productPath } from "@/data/products";
import Home from "@/pages/Home";
import Products from "@/pages/Products";
import ProductPage from "@/pages/ProductPage";
import Resources from "@/pages/Resources";
import ContactPage from "@/pages/ContactPage";
import NotFound from "@/pages/NotFound";

/** Routes only: the router is added by main.tsx (browser) and entry-server.tsx (build). */
export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        {GROUPS.map((g) => <Route key={g.slug} path={groupPath(g.slug)} element={<Products key={g.slug} group={g.slug} />} />)}
        {PRODUCTS.map((p) => <Route key={p.id} path={productPath(p)} element={<ProductPage key={p.id} product={p} />} />)}
        <Route path="/resources" element={<Resources />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/index.html" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
