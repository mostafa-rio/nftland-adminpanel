import { useGetCollectionByIdQuery } from "@/RTKQueryService";
import { Button, Skeleton, TextField } from "@mui/material";

type Props = {
  id: number;
};

function NFTModalCollectionForm({ id }: Props) {
  const { data: collection, isLoading } = useGetCollectionByIdQuery(id);
  if (isLoading)
    return (
      <>
        <Skeleton variant="rectangular" width={210} height={60} />
        <Skeleton variant="rounded" width={210} height={60} />
      </>
    );
  return (
    <form action="">
      <p className="mb-4 text-bold">فرم اطلاعات collection</p>
      <TextField
        className="w-full mt-3"
        label="عنوان کالکشن"
        value={collection?.name}
      />
      <TextField
        className="w-full mt-3"
        label="توضیحات کالکشن"
        value={collection?.description}
      />
      <div className="flex gap-5 mt-4">
        <Button variant="contained" color="info">
          ذخیره
        </Button>
      </div>
    </form>
  );
}

export default NFTModalCollectionForm;
