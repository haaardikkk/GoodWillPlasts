import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";

export { ROUTES, notFound, jsonLdString } from "@/lib/page-meta";
export { SITE_URL } from "@/lib/site";

export const render = (url: string) => renderToString(<StaticRouter location={url}><App /></StaticRouter>);
