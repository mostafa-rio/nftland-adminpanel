import { useGetAdminsQuery } from "@/RTKQueryService";
import { copyToClipboard } from "@/lib/helpers";
import { TAdminUser } from "@/types/Entities";
import Loading from "@components/Loading";
import AdminLayout from "@components/layouts/AdminLayout";
import { Button } from "@mui/material";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { useEffect, useState } from "react";
import CreateAdminModal from "./components/CreateAdminModal";

const columns: readonly GridColDef<TAdminUser>[] = [
  { field: "id", headerName: "ID", width: 70 },
  { field: "mobile", headerName: "موبایل", width: 130 },
  {
    field: "isActive",
    headerName: "وضعیت",
    width: 130,
    valueGetter: (value) => (value ? "فعال" : "غیر فعال"),
  },
  { field: "createDate", headerName: "تاریخ ساخت", width: 130 },
];
function AdminsPage() {
  const { data, isLoading, isError } = useGetAdminsQuery();
  const [createAdminOpen, setCreateAdminOpen] = useState(false);

  useEffect(() => {
    console.log(data);
  }, [data]);

  return (
    <AdminLayout>
      <CreateAdminModal
        open={createAdminOpen}
        onClose={() => setCreateAdminOpen(false)}
      />
      <div className="lg:h-[80vh]">
        {isLoading && <Loading />}
        <div className="m-5">
          <Button onClick={() => setCreateAdminOpen(true)} variant="contained">
            ساخت ادمین
          </Button>
        </div>
        {data && (
          <DataGrid
            style={{ direction: "rtl" }}
            // onRowClick={({ row }) => handleOpen(row)}
            rows={data}
            columns={columns}
            getCellClassName={({}) => "cursor-pointer"}
            onCellClick={({ value, field, row }) => {
              copyToClipboard(value as string, "مقدار " + field + " کپی شد");
            }}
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
