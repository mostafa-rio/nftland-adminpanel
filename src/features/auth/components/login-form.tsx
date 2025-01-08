import { Button, CircularProgress, TextField } from "@mui/material";
import { ChangeEvent, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { callLoginApi } from "../../../api/auth.api";
import { setAuthUserAction } from "../authSlice";

export function LoginForm() {
  const [data, setData] = useState({ username: "", password: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const dispatch = useDispatch();

  const handleChangeInput = (e: ChangeEvent<HTMLInputElement>) => {
    setData({ ...data, [e.currentTarget.name]: e.currentTarget.value });
  };

  const handleLogin = async () => {
    setIsSubmitting(true);
    try {
      const result = await callLoginApi(data.username, data.password);
      if (result) {
        setIsSubmitting(false);
        dispatch(
          setAuthUserAction({ token: result.access_token, user: result.admin })
        );
        toast.success("با موفقیت وارد سیستم شدید");
        location.reload();
      } else {
        throw Error("Failed to login");
      }
    } catch {
      setIsSubmitting(false);
      toast.error("نام کاربری یا رمز عبور اشتباه است");
    }
  };
  return (
    <div className="bg-gray-100 flex h-screen items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white shadow-md rounded-md p-8">
          <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900">
            ورود به حساب کاربری
          </h2>

          <form className="space-y-6 mt-4">
            <div className="mt-1">
              <TextField
                onChange={handleChangeInput}
                name="username"
                type="text"
                label="نام کاربری"
                className="w-full"
                dir="ltr"
                required
              />
            </div>

            <div className="mt-1">
              <TextField
                onChange={handleChangeInput}
                name="password"
                label="رمزعبور"
                className="w-full"
                type="password"
                dir="ltr"
                required
              />
            </div>

            <div>
              <Button
                onClick={(e) => {
                  e.preventDefault();
                  handleLogin();
                }}
                disabled={isSubmitting}
                variant="contained"
                color="primary"
              >
                {isSubmitting ? <CircularProgress size={20} /> : "ورود"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
