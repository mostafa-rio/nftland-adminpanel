import { TFetchNFTsResponse } from "@/types/ApiResponse.type";
import { axiosInstance } from "./config.api";

export async function fetchNFTs() {
  try {
    const res = await axiosInstance.get("/nft");
    return res.data as TFetchNFTsResponse;
  } catch (error) {
    console.log("API Call Failed: nft.api/fetchNFTs");
    throw error;
  }
}
