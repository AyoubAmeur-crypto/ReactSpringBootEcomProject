import "./App.css";
import AllRoutes from "./Router/AllRoutes";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { useLocation } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const location = useLocation();

  const isRestrictedPath = [
  "/login",
  "/register-user",
  "/admin-login",
  "/admin/admin"
].includes(location.pathname);

return (
  <div>
    {!isRestrictedPath && <Navbar />}
    <div style={{ minHeight: "90vh" }}>
      <AllRoutes />
    </div>
    {!isRestrictedPath && <Footer />}
    <ToastContainer 
      position="top-right"
      autoClose={3000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="light"
    />
  </div>
);

}
export default App;

