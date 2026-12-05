// godrixmobility.com/nikhil-teltumbade.html: hydrates the pre-rendered page (npm run build:godrix).
import "godrix-ui/themes/interceptor.css";
import "./layout.css";
import "./godrix.css";
import { hydrateRoot, createRoot } from "react-dom/client";
import App from "./App";

const el = document.getElementById("pf-root")!;
if (el.firstElementChild) hydrateRoot(el, <App site="godrix" />);
else createRoot(el).render(<App site="godrix" />);
