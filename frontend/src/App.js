import MenuPage from "./pages/MenuPage";
import OrdersPage from "./pages/OrdersPage";

function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Eatoes Admin Dashboard</h1>
      <MenuPage />
      <hr />
      <OrdersPage />
    </div>
  );
}

export default App;
