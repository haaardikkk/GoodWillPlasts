import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./styles/site.css";
import { injectGTM } from "./lib/advanced-seo";

injectGTM();

const root = document.getElementById("root")!;
const app = <BrowserRouter><App /></BrowserRouter>;

// Built pages already contain their HTML. In development the root is empty.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
