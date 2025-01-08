import {
  TCreateAdminPayload,
  TEditCollectionInfoPayload,
  TEditCollectionMintInfoPayload,
  TEditNFTInfoPayload,
  TEditNftMintInfoPayload,
  TGetCollectionResponse,
  TGetNFTByIdResponse,
  TSettingsResponse,
  TUpdateMintFeeSettingsPayload,
} from "@/types/Api.type";
import { TAdminNFTsNFTItem, TAdminUser } from "@/types/Entities";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const RTKQueryService = createApi({
  refetchOnFocus: true,
  refetchOnMountOrArgChange: true,
  refetchOnReconnect: true,
  keepUnusedDataFor: 0,
  reducerPath: "api",
  tagTypes: ["nfts", "admin-list", "nft-by-id", "settings"],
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
        providesTags: ["nfts"],
      }
    ),
    getNFTById: builder.query<TGetNFTByIdResponse, number>({
      query: (id) => `/admin/nft/${id}`,
      providesTags: ["nft-by-id"],
    }),

    editNFTInfo: builder.mutation<
      any,
      { id: number; payload: TEditNFTInfoPayload }
    >({
      query: ({ id, payload }) => ({
        url: `/admin/nft/${id}`,
        body: payload,
        method: "PATCH",
      }),
      invalidatesTags: ["nfts", "nft-by-id"],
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

    editCollectionInfo: builder.mutation<
      any,
      { id: number; payload: TEditCollectionInfoPayload }
    >({
      query: ({ id, payload }) => ({
        url: `/admin/collection/${id}`,
        body: payload,
        method: "PATCH",
      }),
    }),

    //settings
    getSettings: builder.query<TSettingsResponse, void>({
      query: () => `/admin/settings`,
      providesTags: ["settings"],
    }),
    updateMintFeeSettings: builder.mutation<any, TUpdateMintFeeSettingsPayload>(
      {
        query: (payload) => ({
          url: "/admin/settings/mint-fee",
          body: payload,
          method: "PATCH",
        }),
        invalidatesTags: ["settings"],
      }
    ),
  }),
});

export const {
  useGetAdminsQuery,
  useGetNFTsQuery,
  useGetCollectionByIdQuery,
  useCreateAdminMutation,
  useEditCollectionMintInfoMutation,
  useEditNFTInfoMutation,
  useEditNftMintInfoMutation,
  useGetNFTByIdQuery,
  useEditCollectionInfoMutation,
  useGetSettingsQuery,
  useUpdateMintFeeSettingsMutation,
} = RTKQueryService;
