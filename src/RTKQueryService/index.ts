import { TCreateAdminPayload } from "@/types/Api.type";
import {
  TAdminNFTsNFTItem,
  TAdminUser,
  TCollectionItem,
} from "@/types/Entities";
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
    getAdmins: builder.query<TAdminUser[], void>({
      query: () => `/admin/list`,
      providesTags: ["admin-list"] as any,
    }),
    createAdmin: builder.mutation<TAdminUser, TCreateAdminPayload>({
      query: (payload) => ({
        url: "/admin/create",
        body: payload,
        method: "POST",
      }),
      invalidatesTags: ["admin-list"] as any,
    }),
    getCollectionById: builder.query<TCollectionItem, number>({
      query: (id) => `/admin/collection/${id}`,
    }),
    getNFTs: builder.query<{ items: TAdminNFTsNFTItem[]; count: number }, void>(
      {
        query: () => `/admin/nft`,
      }
    ),
  }),
});

export const {
  useGetAdminsQuery,
  useGetNFTsQuery,
  useGetCollectionByIdQuery,
  useCreateAdminMutation,
} = RTKQueryService;
