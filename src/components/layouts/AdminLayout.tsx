import { ReactNode } from "react";
import AdminSidebar from "../AdminSidebar";
import { Navbar } from "../navbar/navbar";

function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="container p-4 mx-auto">
      <header className="mb-5">
        <Navbar />
      </header>
      <div className="flex flex-col lg:flex-row gap-5">
        <div className="w-full lg:w-1/5">
          <AdminSidebar />
        </div>
        <div className="w-full lg:w-4/5">{children}</div>
      </div>
    </div>
  );
}

export default AdminLayout;
