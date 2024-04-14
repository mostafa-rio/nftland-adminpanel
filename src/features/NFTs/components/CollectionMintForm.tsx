import { useEditCollectionMintInfoMutation } from "@/RTKQueryService";
import { TEditCollectionMintInfoPayload } from "@/types/Api.type";
import { Button, TextField, Typography } from "@mui/material";
import { DateTimePicker } from "@mui/x-date-pickers";
import moment, { Moment } from "moment";
import { useForm } from "react-hook-form";

type Props = {
  collectionId: number;
};

function CollectionMintForm({ collectionId }: Props) {
  const {
    handleSubmit,
    register,
    setValue,
    getValues,
    formState: { errors },
  } = useForm<TEditCollectionMintInfoPayload>();
  const [mutate, {}] = useEditCollectionMintInfoMutation();

  const submitCollectionMintInfo = (data: TEditCollectionMintInfoPayload) => {
    console.log(data);
    mutate({
      id: collectionId,
      payload: data,
    });
  };

  return (
    <form onSubmit={handleSubmit(submitCollectionMintInfo)}>
      <Typography className="text-xl">اطلاعات کالکشن</Typography>

      <TextField
        {...register("tokenAddress", {
          required: { value: true, message: "این فیلد الزامی است!" },
        })}
        className="w-full mt-3"
        label="Token Addres"
        placeholder="آدرس کانترکت مطعلق به کالکشن این nft"
        helperText={errors.tokenAddress?.message}
        FormHelperTextProps={{ className: "text-red-500" }}
      />

      <TextField
        {...register("owner", {
          required: { value: true, message: "این فیلد الزامی است!" },
        })}
        className="w-full mt-3"
        label="Owner"
        placeholder="آدرس ولت مالک کالکشن "
        helperText={errors.owner?.message}
        FormHelperTextProps={{ className: "text-red-500" }}
      />

      <DateTimePicker
        label="تاریخ ساخت Collection"
        {...register("mintDate", {
          required: { value: true, message: "این فیلد الزامی است!" },
        })}
        value={moment(getValues("mintDate"))}
        onChange={(e: Moment | null) => {
          if (e) {
            setValue("mintDate", e.toISOString());
          }
        }}
        className="w-full mt-3"
      />
      <div className="mt-3">
        <Button type="submit" variant="outlined">
          ذخیره اطلاعات کالکشن
        </Button>
      </div>
    </form>
  );
}

export default CollectionMintForm;
