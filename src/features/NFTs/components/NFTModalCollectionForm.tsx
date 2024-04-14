import { useGetCollectionByIdQuery } from "@/RTKQueryService";
import { CollectionStatusTranslations } from "@/lib/constants";
import { getFileUrl } from "@/lib/helpers";
import { TCollectionStatus } from "@/types/Entities";
import ErrorBox from "@components/ErrorBox";
import { Alert, Button, Skeleton, TextField } from "@mui/material";

type Props = {
  id: number;
};

function NFTModalCollectionForm({ id }: Props) {
  const {
    data: collection,
    isLoading,
    isError,
  } = useGetCollectionByIdQuery(id);
  const canEditCollection = collection?.status !== TCollectionStatus.Minted;

  if (isLoading)
    return (
      <>
        <Skeleton variant="rectangular" width={210} height={60} />
        <Skeleton variant="rounded" width={210} height={60} />
      </>
    );
  if (isError) return <ErrorBox message="خطا در هنگام دریافت اطلاعات" />;

  return collection ? (
    <form action="">
      <p className="mb-4 text-bold">فرم اطلاعات collection</p>
      <div className="flex gap-3">
        <div className="w-1/2">
          <img
            src={getFileUrl(collection!.coverId)}
            className="aspect-video h-24 rounded"
          />
          <div>
            <Button
              LinkComponent={"a"}
              href={getFileUrl(collection!.coverId)}
              target="_blank"
            >
              دانلود کاور کالکشن
            </Button>
          </div>
        </div>
        <div className="w-1/2">
          <img
            src={getFileUrl(collection!.imageId)}
            className="aspect-square h-24 rounded"
          />
          <div>
            <Button
              LinkComponent={"a"}
              href={getFileUrl(collection!.imageId)}
              target="_blank"
            >
              دانلود لوگو کالکشن
            </Button>
          </div>
        </div>
      </div>
      <Alert color="info" className="mt-3">
        <span className="pl-1">وضعیت کالکشن:</span>
        {CollectionStatusTranslations[collection.status as TCollectionStatus]}
      </Alert>
      <TextField
        className="w-full mt-5"
        label="عنوان کالکشن"
        value={collection?.name}
      />
      <TextField
        className="w-full mt-3"
        label="نماد (symbol)"
        value={collection?.symbol}
      />
      <TextField
        className="w-full mt-3"
        label="توضیحات کالکشن"
        value={collection?.description}
      />
      <div className="flex gap-5 mt-4">
        {canEditCollection && (
          <Button variant="contained" color="info">
            ذخیره
          </Button>
        )}
      </div>
    </form>
  ) : (
    <ErrorBox message="خطا در هنگام دریافت اطلاعات" />
  );
}

export default NFTModalCollectionForm;
