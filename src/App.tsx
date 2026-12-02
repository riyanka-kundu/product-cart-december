import { Route, Routes } from "react-router-dom";
import Cart from "./components/cart";
import ProductList from "./components/product-list";
import ProductDetails from "./pages/product-details";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<ProductList />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/cart" element={<Cart />} />
    </Routes>
  );
};

export default App;
