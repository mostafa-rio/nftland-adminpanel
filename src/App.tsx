import { LoginForm } from "@/features/auth/components/login-form";
import NotFoundPage from "@components/NotFoundPage";
import AdminLayout from "@components/layouts/AdminLayout";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import NFTsPage from "./features/NFTs/nfts.page";
import AdminsPage from "./features/admins/admins.page";
import { getIsLoggedIn } from "./features/auth/authSlice";
import SettingsPage from "./features/settings/settings.page";
import { useAppSelector } from "./hooks";

function App() {
  const isLoggedIn = useAppSelector((state) => getIsLoggedIn(state.auth));
  if (!isLoggedIn) return <LoginForm />;

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <AdminLayout>
                <div>دشبورد</div>
              </AdminLayout>
            }
          />
          <Route path="/admins" element={<AdminsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/nfts" element={<NFTsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
