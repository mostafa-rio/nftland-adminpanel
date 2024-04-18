import { useEditNFTInfoMutation } from "@/RTKQueryService";
import { NFTStatusTranslations } from "@/lib/constants";
import { TAdminNFTsNFTItem, TNFTStatus } from "@/types/Entities";
import { Alert, Button, MenuItem, Select, TextField } from "@mui/material";
import { useForm } from "react-hook-form";

type Props = {
  nft: TAdminNFTsNFTItem;
};

function NFTModalNFTForm({ nft }: Props) {
  const [mutate, {}] = useEditNFTInfoMutation();
  const {
    getValues,
    register,
    handleSubmit,
    setValue,
    trigger,
    formState: { errors },
  } = useForm({
    defaultValues: {
      status: nft.status,
      price: nft.price,
      name: nft.name,
      description: nft.description,
    },
  });
  const submitEdit = (data: any) => {
    console.log(data);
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
        <Button type="submit" variant="contained" color="info">
          ذخیره
        </Button>
      </div>
    </form>
  );
}

export default NFTModalNFTForm;
