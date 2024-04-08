import { TCollection } from "@/types/Collection.type";
import { axiosInstance } from "./config.api";

export async function fetchCollectionById(id: number) {
  try {
    const res = await axiosInstance.get("/collection/" + id);
    return res.data as TCollection;
  } catch (error) {
    console.log("Failed ");
    throw error;
  }
}
