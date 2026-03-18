import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { CartProvider } from "./context/CartContext.tsx";
import { LovedProvider } from "./context/LovedContext.tsx";
import { ProductsProvider } from "./context/ProductContext.tsx";

createRoot(document.getElementById("root")!).render(
  <CartProvider>
    <LovedProvider>
      <ProductsProvider>
      <App />
      </ProductsProvider>
    </LovedProvider>
  </CartProvider>
);
