import { useCreateAdminMutation } from "@/RTKQueryService";
import { TCreateAdminPayload } from "@/types/Api.type";
import {
  Button,
  CircularProgress,
  Dialog,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

function CreateAdminModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const {
    handleSubmit,
    reset: resetForm,
    setValue,
    getValues,
    register,
  } = useForm<TCreateAdminPayload>({
    defaultValues: {
      isActive: false,
      mobile: "",
      password: "",
    },
  });
  const [createAdmin, { isLoading }] = useCreateAdminMutation();

  const submitForm = async (data: TCreateAdminPayload) => {
    try {
      await createAdmin(data).unwrap();
      toast.success("ادمین با موفقیت ساخته شد");
    } catch (err: any) {
      if (err.status == 409) {
        return toast.error("تلفن همراه تکراری است");
      }
      if (err.status == 400) {
        return toast.error("اطلاعات ورودی صحیح نیست. لطفا دوباره تلاش کنید!");
      }
      toast.error("خطا در ساخت ادمین. لطفا دوباره تلاش کنید!");
    }
  };

  return (
    <Dialog
      open={open}
      onClose={() => {
        resetForm();
        onClose();
      }}
    >
      <form onSubmit={handleSubmit(submitForm)} className="p-5">
        <div>فرم ساخت ادمین</div>
        <TextField
          {...register("mobile", {
            required: {
              value: true,
              message: "لطفا تلفن همراه خود را وارد کنید",
            },
          })}
          label="تلفن همراه"
          type="number"
          className="w-full mt-3"
        />
        <TextField
          {...register("password", {
            required: {
              value: true,
              message: "لطفا رمز عبور خود را وارد کنید",
            },
          })}
          label="رمز عبور"
          className="w-full mt-3"
        />
        <Select
          label="وضعیت"
          onChange={(e) => {
            setValue("isActive", e.target.value === "true");
          }}
          value={getValues("isActive")}
          placeholder="fdsfds"
          className="text-black flex gap-2 mt-3"
        >
          <MenuItem className="mb-2" value={"true"}>
            فعال
          </MenuItem>
          <MenuItem className="mb-2" value={"false"}>
            غیر فعال
          </MenuItem>
        </Select>
        <div className="mt-5">
          <Button variant="contained" type="submit">
            {isLoading ? <CircularProgress /> : "ثبت"}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}

export default CreateAdminModal;
