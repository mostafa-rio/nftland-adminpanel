import {
  useEditCollectionMintInfoMutation,
  useGetCollectionByIdQuery,
} from "@/RTKQueryService";
import { TEditCollectionMintInfoPayload } from "@/types/Api.type";
import Loading from "@components/Loading";
import { Button, TextField, Typography } from "@mui/material";
import { DateTimePicker } from "@mui/x-date-pickers";
import moment, { Moment } from "moment";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

type Props = {
  collectionId: number;
};

function CollectionMintForm({ collectionId }: Props) {
  const { data, isLoading } = useGetCollectionByIdQuery(collectionId);
  const {
    handleSubmit,
    register,
    setValue,
    getValues,
    trigger,
    formState: { errors },
  } = useForm<TEditCollectionMintInfoPayload>();
  const [mutate, {}] = useEditCollectionMintInfoMutation();

  const submitCollectionMintInfo = async (
    data: TEditCollectionMintInfoPayload
  ) => {
    console.log(data);
    try {
      await mutate({
        id: collectionId,
        payload: data,
      });

      toast.success("اطلاعات کالکشن با موفقیت ذخیره شد");
    } catch (err) {
      toast.error("خطا در ذخیره اطلاعات. لطفا دوباره تلاش کنید");
    }
  };

  useEffect(() => {
    if (data) {
      setValue("mintDate", data.mintDate);
      trigger("mintDate");
    }
  }, [data]);

  if (isLoading) return <Loading />;

  return (
    data && (
      <form onSubmit={handleSubmit(submitCollectionMintInfo)}>
        <Typography className="text-xl">اطلاعات کالکشن</Typography>

        <TextField
          {...register("tokenAddress", {
            required: { value: true, message: "این فیلد الزامی است!" },
            value: data?.tokenAddress,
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
            value: data?.owner,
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
          onChange={(e: Moment | null) => {
            if (e) {
              setValue("mintDate", e.toISOString());
            }
          }}
          value={moment(getValues("mintDate"))}
          className="w-full mt-3"
        />
        <div className="mt-3">
          <Button type="submit" variant="outlined">
            ذخیره اطلاعات کالکشن
          </Button>
        </div>
      </form>
    )
  );
}

export default CollectionMintForm;
