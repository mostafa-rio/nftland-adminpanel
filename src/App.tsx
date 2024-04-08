import { LoginForm } from "@components/login-form/login-form";
import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import NFTsPage from "./pages/NFTs/NFTsPage";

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
            <Route path="/" element={<NFTsPage />} />
          </Routes>
        </BrowserRouter>
      ) : (
        <LoginForm />
      )}
    </div>
  );
}

export default App;
