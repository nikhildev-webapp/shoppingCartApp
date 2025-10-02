import "./App.css";
import Cart from "./components/Cart";
import ProductList from "./components/productList";

function App() {
  return (
    <>
      <div style={{ display: "flex", gap: "30px", padding: "20px" }}>
        <ProductList />
      </div>
      <Cart />
    </>
  );
}

export default App;
