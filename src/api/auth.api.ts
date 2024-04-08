import axios from "axios";

export async function callLoginApi(username: string, password: string) {
  try {
    const result: {
      data: {
        access_token: string;
        admin: {
          id: 1;
          mobile: string;
          isActive: boolean;
          createDate: string;
          updateDate: string;
          deleteDate: null;
        };
      };
    } = await axios.post("https://nftland.liara.run" + "/admin/auth/login", {
      username: "09108349466",
      password: "123456..",
    });
    localStorage.setItem("user", JSON.stringify(result.data.admin));
    localStorage.setItem("token", result.data.access_token);
    return result.data;
  } catch (error) {
    console.log(error);
  }
}
