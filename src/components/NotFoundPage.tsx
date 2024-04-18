import ErrorBox from "./ErrorBox";
import AdminLayout from "./layouts/AdminLayout";

function NotFoundPage() {
  return (
    <AdminLayout>
      <ErrorBox message="صفحه مورد نظر یافت نشد" />
    </AdminLayout>
  );
}

export default NotFoundPage;
