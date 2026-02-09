import Products from "./pages/Products";
import { CartProvider } from "./context/CartContext";
import "./App.css";

export default function App() {
  return (
    <CartProvider>
      <Products />
    </CartProvider>
  );
}
