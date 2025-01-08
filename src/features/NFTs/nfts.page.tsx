import { useGetNFTsQuery } from "@/RTKQueryService";
import { globalTableJalaliFormat } from "@/lib/constants";
import { translateNFTStatus } from "@/lib/helpers";
import { Button } from "@mui/material";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import moment from "moment-jalaali";
import { useState } from "react";
import AdminLayout from "../../components/layouts/AdminLayout";
import { TAdminNFTsNFTItem, TNFTStatus } from "../../types/Entities";
import MintModal from "./components/mintModal/MintModal";
import NFTModal from "./components/nftModal/NFTModal";

export default function NFTsPage() {
  const columns: readonly GridColDef<TAdminNFTsNFTItem>[] = [
    { field: "id", headerName: "ID", width: 40 },
    { field: "name", headerName: "نام", width: 130 },
    {
      field: "user",
      headerName: "کاربر",
      width: 130,
      valueGetter: (value, row) => row.user.firstName + " " + row.user.lastName,
    },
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
    {
      field: "actions",
      headerName: "",
      width: 150,
      renderCell: ({ row }) => {
        return (
          <Button
            variant="contained"
            disableElevation
            onClick={(e) => {
              e.stopPropagation();
              setMintModalNft(row);
            }}
          >
            ذخیره اطلاعات مینت
          </Button>
        );
      },
    },
  ];
  const [selectedRow, setSelectedRow] = useState<TAdminNFTsNFTItem | null>(
    null
  );
  const { data } = useGetNFTsQuery();
  const [mintModalNft, setMintModalNft] = useState<TAdminNFTsNFTItem | null>(
    null
  );
  const [isNFTModalOpen, setIsNFTModalOpen] = useState(false);
  const isMintModalOpen = Boolean(mintModalNft);
  const handleOpen = (row: TAdminNFTsNFTItem) => {
    setIsNFTModalOpen(true);
    setSelectedRow(row);
  };

  return (
    <AdminLayout>
      {selectedRow && (
        <NFTModal
          onClose={() => setIsNFTModalOpen(false)}
          open={isNFTModalOpen}
          id={selectedRow.id}
        />
      )}
      {mintModalNft && (
        <MintModal
          open={isMintModalOpen}
          nft={mintModalNft}
          onClose={() => {
            setMintModalNft(null);
          }}
        />
      )}
      <div className="lg:h-[80vh]">
        {data && (
          <DataGrid
            getRowClassName={() => "cursor-pointer"}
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
