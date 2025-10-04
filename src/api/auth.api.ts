/** @format */

import { TAuthUser } from "@/types/Entities";
import axios from "axios";

export async function callLoginApi(username: string, password: string) {
  try {
    const result: {
      data: {
        access_token: string;
        admin: TAuthUser;
      };
    } = await axios.post(
      "https://api-nftland.liara.run/api" + "/admin/auth/login",
      {
        username: username,
        password: password,
      }
    );
    localStorage.setItem("user", JSON.stringify(result.data.admin));
    localStorage.setItem("token", result.data.access_token);
    return result.data;
  } catch (error) {
    console.log(error);
  }
}
