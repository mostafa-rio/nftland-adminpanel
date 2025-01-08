import { getAuthUserSelector } from "@/features/auth/authSlice";
import { useAppSelector } from "@/hooks";

export function Navbar() {
  const authUser = useAppSelector((state) => getAuthUserSelector(state.auth));
  return (
    <nav className="rtl rounded-xl flex items-center justify-between text-white mt-5 p-5 flex-wrapp-6 bg-blue-500">
      <div>پنل مدیریت NFTLAND</div>
      <div>ادمین:‌ {authUser?.mobile}</div>
    </nav>
  );
}
