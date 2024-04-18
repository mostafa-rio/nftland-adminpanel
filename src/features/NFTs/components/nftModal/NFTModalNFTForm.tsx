import { useEditNFTInfoMutation } from "@/RTKQueryService";
import { NFTStatusTranslations } from "@/lib/constants";
import { TEditNFTInfoPayload, TGetNFTByIdResponse } from "@/types/Api.type";
import { TNFTStatus } from "@/types/Entities";
import {
  Alert,
  Button,
  CircularProgress,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

type Props = {
  nft: TGetNFTByIdResponse;
};
type FormValues = Omit<TEditNFTInfoPayload, "collectionId">;
function NFTModalNFTForm({ nft }: Props) {
  const [mutate, {}] = useEditNFTInfoMutation();
  const {
    getValues,
    register,
    handleSubmit,
    setValue,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: {
      status: nft.status,
      price: +nft.price,
      name: nft.name,
      description: nft.description,
    },
  });
  const submitEdit = async (data: FormValues) => {
    try {
      const res: any = await mutate({
        payload: { ...data, collectionId: nft.collectionId },
        id: nft.id,
      });
      if (res.error) {
        throw Error(res.error);
      } else {
        toast.success("اطلاعات با موفقیت ذخیره شد");
      }
    } catch (err) {
      console.log(err);
      toast.error("خطا در ذخیره اطلاعات. لطفا دوباره تلاش کنید");
    }
  };
  return (
    <form onSubmit={handleSubmit(submitEdit)}>
      <p className="mb-4 text-bold">فرم اطلاعات NFT</p>

      <Alert color="info" className="mt-3">
        <span className="pl-1">وضعیت:</span>
        {NFTStatusTranslations[nft.status]}
      </Alert>
      <p className="text-sm mt-3 text-gray-600">وضعیت NFT</p>
      <Select
        className="text-black flex gap-2"
        value={getValues("status")}
        onChange={(e) => {
          setValue("status", e.target.value as TNFTStatus);
          trigger("status");
        }}
      >
        {Object.keys(NFTStatusTranslations).map((item) => (
          <MenuItem
            key={item}
            className={
              "my-auto bg-transparent " +
              (item === nft.status ? "bg-blue-300" : "")
            }
            value={item}
          >
            <div className="my-auto">
              {
                NFTStatusTranslations[
                  item as keyof typeof NFTStatusTranslations
                ]
              }
            </div>
          </MenuItem>
        ))}
      </Select>
      <TextField
        {...register("name", {
          required: { value: true, message: "این فیلد الزامی است!" },
        })}
        className="w-full mt-3"
        label="نام nft"
        error={Boolean(errors.name?.message)}
        helperText={errors.name?.message}
        FormHelperTextProps={{ className: "text-red-500" }}
      />
      <TextField
        {...register("price", {
          required: { value: true, message: "این فیلد الزامی است!" },
          setValueAs: (value) => +value,
        })}
        className="w-full mt-3"
        label="قیمت به دلار"
        type="number"
        error={Boolean(errors.price?.message)}
        helperText={errors.price?.message}
        FormHelperTextProps={{ className: "text-red-500" }}
      />
      <TextField
        {...register("description", {
          required: { value: true, message: "این فیلد الزامی است!" },
        })}
        className="w-full mt-3"
        label="توضیحات"
        error={Boolean(errors.description?.message)}
        helperText={errors.description?.message}
        FormHelperTextProps={{ className: "text-red-500" }}
      />
      <div className="flex gap-5 mt-4">
        <Button
          disabled={isSubmitting}
          type="submit"
          variant="contained"
          color="info"
        >
          {isSubmitting ? <CircularProgress size={14} /> : "ذخیره"}
        </Button>
      </div>
    </form>
  );
}

export default NFTModalNFTForm;
