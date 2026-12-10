import { Link } from "react-router-dom";
import { photo, product } from "@/data/products";

export default function NotFound() {
  return (
    <section className="lift" style={{ background: "#FFC629" }}>
      <div className="wrap pad two" style={{ paddingTop: 170, alignItems: "center" }}>
        <div>
          <h1 className="h1">This page is empty</h1>
          <p style={{ margin: "24px 0 32px", maxWidth: "40ch", fontSize: 20 }}>The page you wanted doesn't exist or has moved.</p>
          <div className="row"><Link className="bt navy" to="/products">See all containers</Link><Link className="bt line" to="/">Go to the home page</Link></div>
        </div>
        <img src={photo(product("double"), "blue")} alt="" style={{ justifySelf: "center", width: "min(340px, 80%)", height: "auto" }} />
      </div>
    </section>
  );
}
