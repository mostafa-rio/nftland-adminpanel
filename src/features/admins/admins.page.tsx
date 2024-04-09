import { useGetAdminsQuery } from "@/RTKQueryService";
import { TAdminUser } from "@/types/Entities";
import Loading from "@components/Loading";
import AdminLayout from "@components/layouts/AdminLayout";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { useEffect } from "react";

const columns: readonly GridColDef<TAdminUser>[] = [
  { field: "id", headerName: "ID", width: 70 },
  { field: "mobile", headerName: "موبایل", width: 130 },
  { field: "createDate", headerName: "تاریخ ساخت", width: 130 },
];
function AdminsPage() {
  const { data, isLoading, isError } = useGetAdminsQuery(null);

  useEffect(() => {
    console.log(data);
  }, [data]);

  return (
    <AdminLayout>
      <div className="lg:h-[80vh]">
        {isLoading && <Loading />}
        {data && (
          <DataGrid
            style={{ direction: "rtl" }}
            // onRowClick={({ row }) => handleOpen(row)}
            rows={data}
            columns={columns}
            // onCellClick={({ value, field }) => {
            //   copyToClipboard(value as string, "مقدار " + field + " کپی شد");
            // }}
            //   initialState={{
            //     pagination: {
            //       paginationModel: { page: 0, pageSize: 5 },
            //     },
            //   }}
            pageSizeOptions={[5, 10]}
            //   checkboxSelection
          />
        )}
      </div>
    </AdminLayout>
  );
}

export default AdminsPage;
