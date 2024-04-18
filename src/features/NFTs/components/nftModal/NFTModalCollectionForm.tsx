import {
  useEditCollectionInfoMutation,
  useGetCollectionByIdQuery,
} from "@/RTKQueryService";
import {
  BlockchainNameTranslation,
  CollectionStatusTranslations,
  CollectionTypeTranslation,
} from "@/lib/constants";
import { getFileUrl } from "@/lib/helpers";
import { TEditCollectionInfoPayload } from "@/types/Api.type";
import {
  TBlockchain,
  TCollectionStatus,
  TCollectionType,
} from "@/types/Entities";
import ErrorBox from "@components/ErrorBox";
import Loading from "@components/Loading";
import {
  Alert,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

type Props = {
  id: number;
};

type FormData = TEditCollectionInfoPayload;

function NFTModalCollectionForm({ id }: Props) {
  const [mutate] = useEditCollectionInfoMutation();
  const {
    data: collection,
    isLoading,
    isError,
  } = useGetCollectionByIdQuery(id);
  const canEditCollection = collection?.status !== TCollectionStatus.Minted;
  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    trigger,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      status: TCollectionStatus.Minted,
      type: TCollectionType.ERC721,
      blockchain: TBlockchain.Polygon,
    },
  });

  const submitCollection = async (data: FormData) => {
    console.log(data);
    try {
      if (collection) {
        await mutate({ id: collection.id, payload: data });
        toast.success("تغییرات کالکشن با موفقیت ذخیره شد");
      }
    } catch (err) {
      console.log(err);
      toast.error(
        "خطا در ذخیره تغییرات کالکشن. لطفا در صورت تکرار گزارش دهید!"
      );
    }
  };

  useEffect(() => {
    if (collection) {
      setValue("type", collection.type);
      setValue("blockchain", collection.blockchain);
      setValue("status", collection.status);
      trigger("status");
    }
  }, [collection]);

  if (isLoading)
    return (
      <>
        <Loading />
      </>
    );

  if (isError) return <ErrorBox message="خطا در هنگام دریافت اطلاعات" />;

  return collection ? (
    <form onSubmit={handleSubmit(submitCollection)}>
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
              rel="nofollow"
              href={getFileUrl(collection!.imageId)}
            >
              دانلود لوگو کالکشن
            </Button>
          </div>
        </div>
      </div>
      <Alert color="info" className="mt-5">
        <span className="pl-1">وضعیت کالکشن:</span>
        {CollectionStatusTranslations[collection.status as TCollectionStatus]}
      </Alert>

      <Alert color="warning" className="mt-5">
        توجه:‌ در صورت قرار گیری کالکشن در وضعیت مینت شده امکان ویرایش وجود
        ندارد
      </Alert>

      <TextField
        {...register("name", {
          required: { value: true, message: "این فیلد الزامی است!" },
          value: collection?.name,
        })}
        disabled={!canEditCollection}
        className="w-full mt-5"
        label="نام کالکشن"
        placeholder="مقدار name در ساخت کالکشن"
        error={Boolean(errors.name?.message)}
        helperText={errors.name?.message}
        FormHelperTextProps={{ className: "text-red-500" }}
      />
      <TextField
        {...register("symbol", {
          required: { value: true, message: "این فیلد الزامی است!" },
          value: collection?.symbol,
        })}
        disabled={!canEditCollection}
        className="w-full mt-5"
        label="نماد"
        placeholder="مقدار symbol در ساخت کالکشن"
        error={Boolean(errors.symbol?.message)}
        helperText={errors.symbol?.message}
        FormHelperTextProps={{ className: "text-red-500" }}
      />

      <TextField
        {...register("description", {
          required: { value: true, message: "این فیلد الزامی است!" },
          value: collection?.description,
        })}
        disabled={!canEditCollection}
        className="w-full mt-5"
        label="توضیحات کالکشن"
        placeholder="مقدار description در ساخت کالکشن"
        error={Boolean(errors.description?.message)}
        helperText={errors.description?.message}
        FormHelperTextProps={{ className: "text-red-500" }}
      />

      {/* //* Collection Status select */}
      <FormControl fullWidth className="mt-5">
        <InputLabel id="collection-status-select">وضغیت کالکشن</InputLabel>
        <Select
          labelId="collection-status-select"
          value={getValues("status")}
          label="وضعیت کالکشن"
          onChange={(e) => {
            setValue("status", e.target.value as TCollectionStatus);
            trigger("status");
          }}
          disabled={!canEditCollection}
        >
          <MenuItem defaultChecked value={TCollectionStatus.Minted}>
            {CollectionStatusTranslations.Minted}
          </MenuItem>
          <MenuItem value={TCollectionStatus.Submitted}>
            {CollectionStatusTranslations.Submitted}
          </MenuItem>
          <MenuItem value={TCollectionStatus.Rejected}>
            {CollectionStatusTranslations.Rejected}
          </MenuItem>
        </Select>
      </FormControl>

      {/* //* Collection Type select */}
      <FormControl fullWidth className="mt-5">
        <InputLabel id="type-select">نوع کالکشن </InputLabel>
        <Select
          labelId="type-select"
          value={getValues("type")}
          disabled
          label="نوع کالکشن"
          onChange={(e) => {
            setValue("type", e.target.value as TCollectionType);
            trigger("type");
          }}
        >
          <MenuItem value={TCollectionType.ERC1155}>
            {CollectionTypeTranslation["ERC-1155"]}
          </MenuItem>
          <MenuItem value={TCollectionType.ERC721}>
            {CollectionTypeTranslation["ERC-721"]}
          </MenuItem>
        </Select>
      </FormControl>

      {/* //* Collection Blockchain select */}
      <FormControl fullWidth className="mt-5">
        <InputLabel id="blockchain-select">
          شبکه: {collection.blockchain}
        </InputLabel>
        <Select
          labelId="blockchain-select"
          value={getValues("blockchain")}
          disabled
          label="شبکه کالکشن"
          onChange={(e) => {
            setValue("blockchain", e.target.value as TBlockchain);
            trigger("blockchain");
          }}
        >
          <MenuItem value={TBlockchain.Ethereum}>
            {BlockchainNameTranslation.ETH}
          </MenuItem>
          <MenuItem value={TBlockchain.Polygon}>
            {BlockchainNameTranslation.POLYGON}
          </MenuItem>
        </Select>
      </FormControl>

      <div className="flex gap-5 mt-4">
        {canEditCollection && (
          <Button type="submit" variant="contained" color="info">
            ذخیره تغییرات کالکشن
          </Button>
        )}
      </div>
    </form>
  ) : (
    <ErrorBox message="خطا در هنگام دریافت اطلاعات" />
  );
}

export default NFTModalCollectionForm;
