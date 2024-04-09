import { TAdminUser } from "@/types/Entities";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const RTKQueryService = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_BASE_API_URL,
    headers: {
      Authorization: "Bearer " + localStorage.getItem("token"),
    },
  }),
  endpoints: (builder) => ({
    getAdmins: builder.query<TAdminUser[], null>({
      query: () => `/admin/list`,
    }),
  }),
});

export const { useGetAdminsQuery } = RTKQueryService;
