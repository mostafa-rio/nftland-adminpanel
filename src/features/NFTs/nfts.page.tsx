import { useGetNFTsQuery } from "@/RTKQueryService";
import { globalTableJalaliFormat } from "@/lib/constants";
import { translateNFTStatus } from "@/lib/helpers";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import moment from "moment-jalaali";
import { useState } from "react";
import AdminLayout from "../../components/layouts/AdminLayout";
import { TAdminNFTsNFTItem, TNFTStatus } from "../../types/Entities";
import NFTModal from "./components/NFTModal";

const columns: readonly GridColDef<TAdminNFTsNFTItem>[] = [
  { field: "id", headerName: "ID", width: 70 },
  { field: "name", headerName: "نام", width: 130 },
  {
    field: "markets",
    headerName: "مارکتها",
    width: 130,
    sortable: true,
    valueGetter: (value, row) => `opensea`,
  },
  {
    field: "status",
    headerName: "وضعیت",
    width: 130,
    sortable: true,
    valueGetter: (value: string) => translateNFTStatus(value as TNFTStatus),
  },
  {
    field: "description",
    headerName: "توضیحات",
    width: 130,
    sortable: true,
    valueGetter: (value: string, row) =>
      value.substring(value.length - 10) + "...",
  },
  {
    field: "createdDate",
    headerName: "تاریخ ساخت",
    width: 130,
    sortable: true,
    cellClassName: "direction-ltr ",
    valueGetter: (value: never, row: TAdminNFTsNFTItem) =>
      moment(row.createDate).format(globalTableJalaliFormat),
  },
  {
    field: "collectionId",
    headerName: "کالکشن",
    width: 130,
    sortable: true,
  },
];

export default function NFTsPage() {
  const [selectedRow, setSelectedRow] = useState<TAdminNFTsNFTItem | null>(
    null
  );
  const { data } = useGetNFTsQuery();
  const [open, setOpen] = useState(false);
  const handleClose = () => setOpen(false);
  const handleOpen = (row: TAdminNFTsNFTItem) => {
    setOpen(true);
    setSelectedRow(row);
  };
  return (
    <AdminLayout>
      <NFTModal onClose={handleClose} open={open} nft={selectedRow} />
      <div className="lg:h-[80vh]">
        {data && (
          <DataGrid
            style={{ direction: "rtl" }}
            onRowClick={({ row }) => handleOpen(row)}
            rows={data.items}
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
