import { LoginForm } from "@/features/auth/components/login-form";
import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import NFTsPage from "./features/NFTs/nfts.page";
import AdminsPage from "./features/admins/admins.page";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsLoggedIn(true);
    }
  }, []);
  return (
    <div>
      {/* <Navbar /> */}
      {isLoggedIn ? (
        <BrowserRouter>
          <Routes>
            <Route path="/admins" element={<AdminsPage />} />
            <Route path="/nfts" element={<NFTsPage />} />
          </Routes>
        </BrowserRouter>
      ) : (
        <LoginForm />
      )}
    </div>
  );
}

export default App;
