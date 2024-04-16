import {
  TCreateAdminPayload,
  TEditCollectionMintInfoPayload,
  TEditNftMintInfoPayload,
  TGetCollectionResponse,
  TGetNFTByIdResponse,
} from "@/types/Api.type";
import { TAdminNFTsNFTItem, TAdminUser } from "@/types/Entities";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const RTKQueryService = createApi({
  refetchOnFocus: true,
  refetchOnMountOrArgChange: true,
  refetchOnReconnect: true,
  keepUnusedDataFor: 0,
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

    getCollectionById: builder.query<TGetCollectionResponse, number>({
      query: (id) => `/admin/collection/${id}`,
    }),

    getNFTs: builder.query<{ items: TAdminNFTsNFTItem[]; count: number }, void>(
      {
        query: () => `/admin/nft`,
        forceRefetch: () => true,
      }
    ),
    getNFTById: builder.query<TGetNFTByIdResponse, number>({
      query: (id) => `/admin/nft/${id}`,
    }),

    // nft mint
    editNftMintInfo: builder.mutation<
      any,
      { id: number; payload: TEditNftMintInfoPayload }
    >({
      query: ({ id, payload }) => ({
        url: `/admin/nft/${id}/mint`,
        body: payload,
        method: "PATCH",
      }),
    }),

    // collection mint
    editCollectionMintInfo: builder.mutation<
      any,
      { id: number; payload: TEditCollectionMintInfoPayload }
    >({
      query: ({ id, payload }) => ({
        url: `/admin/collection/${id}/mint`,
        body: payload,
        method: "PATCH",
      }),
    }),
    //settings
  }),
});

export const {
  useGetAdminsQuery,
  useGetNFTsQuery,
  useGetCollectionByIdQuery,
  useCreateAdminMutation,
  useEditCollectionMintInfoMutation,
  useEditNftMintInfoMutation,
  useGetNFTByIdQuery,
} = RTKQueryService;
