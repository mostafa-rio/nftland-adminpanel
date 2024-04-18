import {
  useGetSettingsQuery,
  useUpdateMintFeeSettingsMutation,
} from "@/RTKQueryService";
import { TMintFee } from "@/types/Api.type";
import ErrorBox from "@components/ErrorBox";
import Loading from "@components/Loading";
import AdminLayout from "@components/layouts/AdminLayout";
import {
  Button,
  CircularProgress,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";
import { Box } from "@mui/system";
import { useEffect } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import toast from "react-hot-toast";

type FormValues = {
  mintFees: TMintFee[];
};

function SettingsPage() {
  const [mutate] = useUpdateMintFeeSettingsMutation();
  const { data: settingsData, isError, isLoading } = useGetSettingsQuery();
  const {
    control,
    handleSubmit,
    setValue,
    trigger,
    register,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: {
      mintFees: settingsData?.mintFees,
    },
    mode: "onBlur",
  });
  const { fields } = useFieldArray({
    control,
    name: "mintFees" as never,
  });

  useEffect(() => {
    if (settingsData) {
      setValue("mintFees", settingsData.mintFees);
      trigger("mintFees");
    }
  }, [settingsData]);

  const submitSettings = async (data: FormValues) => {
    try {
      const res: any = await mutate(data);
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

  if (isLoading)
    return (
      <AdminLayout>
        <Loading />
      </AdminLayout>
    );
  if (isError)
    return (
      <AdminLayout>
        <ErrorBox message="خطا در دریافت اطلاعات" />
      </AdminLayout>
    );

  return (
    <AdminLayout>
      <Box>
        <Typography className="text-xl">Settings</Typography>
        <form onSubmit={handleSubmit(submitSettings)}>
          {fields.map((field, index) => {
            return (
              <div key={field.id} className="flex gap-3 mt-3">
                <Typography className="my-auto w-32">
                  مارکت:
                  <span className="pr-1">
                    {settingsData?.mintFees[index].marketplace}
                  </span>
                </Typography>
                <Typography className="my-auto w-32">
                  بلاکچین:
                  <span className="pr-1">
                    {settingsData?.mintFees[index].blockchain}
                  </span>
                </Typography>
                <TextField
                  {...register(`mintFees.${index}.price`, {
                    required: { value: true, message: "این فیلد الزامی است!" },
                    setValueAs: (value) => +value,
                  })}
                  type="number"
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="start" className="px-1">
                        دلار
                      </InputAdornment>
                    ),
                  }}
                  error={Boolean(errors.mintFees?.[index]?.price?.message)}
                  helperText={errors.mintFees?.[index]?.price?.message}
                  FormHelperTextProps={{ className: "text-red-500" }}
                />
              </div>
            );
          })}

          <div className="mt-8">
            <Button disabled={isSubmitting} variant="contained" type="submit">
              {isSubmitting ? <CircularProgress size={14} /> : "ذخیره"}
            </Button>
          </div>
        </form>
      </Box>
    </AdminLayout>
  );
}

export default SettingsPage;
