import Cart from "./components/Cart";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

/*
 * Shopping cart page.
 * Loads cart data and supports local item removal and reset.
 */

function App() {
  return (
    <main className="min-h-screen overflow-y-auto sm:p-6">
      <Cart />
      <ToastContainer
        position="top-right"
        autoClose={1000}
        hideProgressBar={false}
        style={{
          top: "12%",
          right: '40%',
          transform: "translateY(-50%)",
        }}
      />
    </main>
  );
}

export default App;