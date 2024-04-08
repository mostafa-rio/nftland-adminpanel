import { Button, TextField } from "@mui/material";
import { ChangeEvent, useState } from "react";
import { callLoginApi } from "../../api/auth.api";

export function LoginForm() {
  const [data, setData] = useState({ username: "", password: "" });

  const handleChangeInput = (e: ChangeEvent<HTMLInputElement>) => {
    setData({ ...data, [e.currentTarget.name]: e.currentTarget.value });
  };

  const handleLogin = async () => {
    const result = await callLoginApi(data.username, data.password);
    // localStorage.setItem("token", result.access_token);
    console.log(result);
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
                variant="contained"
                color="primary"
              >
                ورود
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
