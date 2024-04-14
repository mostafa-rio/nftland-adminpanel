import {
  TAdminNFTsNFTItem,
  TBlockchain,
  TNFTListing,
  TNFTListingItem,
} from "./Entities";

export type TFetchNFTsResponse = {
  count: number;
  items: TAdminNFTsNFTItem[];
};

export type TCreateAdminPayload = {
  mobile: string;
  password: string;
  isActive: boolean;
};

export type TGetCollectionResponse = TCollection;

export type TCollection = {
  id: number;
  name: string;
  symbol: string;
  type: string;
  blockchain: TBlockchain;
  description: string;
  imageId: string;
  coverId: string;
  userId: number;
  status: string;
  tokenAddress?: any;
  owner?: any;
  mintDate?: any;
  createDate: string;
  updateDate: string;
};

export type TEditCollectionMintInfoPayload = {
  tokenAddress: string;
  owner: string;
  mintDate: string;
};
export type TEditNftMintInfoPayload = {
  tokenId: string;
  tokenAddress: string;
  owner: string;
  supply: number;
  stock: number;
  mintDate: string;
  metadata: {};
  listings: TNFTListingItem[];
};

export type TGetNFTByIdResponse = {
  id: number;
  status: string;
  type: string;
  name: string;
  description: string;
  price: string;
  collectionId: number;
  fileId: string;
  userId: number;
  tokenId: string;
  tokenAddress: string;
  owner: string;
  supply: number;
  stock: number;
  mintDate: string;
  metadata: any;
  createDate: string;
  updateDate: string;
  listings: TNFTListing[];
  collection: TCollection;
};
