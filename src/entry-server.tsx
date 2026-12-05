// Pre-renders the Godrix page to HTML at build time, so search engines see the full text.
import { renderToString } from "react-dom/server";
import App from "./App";

export function render() {
  return renderToString(<App site="godrix" />);
}
