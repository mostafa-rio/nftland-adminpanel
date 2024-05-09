import {
  TAdminNFTsNFTItem,
  TBlockchain,
  TCollectionStatus,
  TCollectionType,
  TMarketplace,
  TNFTListing,
  TNFTListingItem,
  TNFTStatus,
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
  type: TCollectionType;
  blockchain: TBlockchain;
  description: string;
  imageId: string;
  coverId: string;
  userId: number;
  status: TCollectionStatus;
  tokenAddress?: any;
  links: { market: TMarketplace; url: string }[];
  owner?: any;
  mintDate?: any;
  createDate: string;
  updateDate: string;
};

export type TEditCollectionMintInfoPayload = {
  tokenAddress: string;
  owner: string;
  mintDate: string;
  links: TCollectionLink[];
};

export type TCollectionLink = {
  market: TMarketplace;
  url: string;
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
  status: TNFTStatus;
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
  user: TAdminNFTsNFTItem["user"];
};

export type TEditCollectionInfoPayload = {
  name: string;
  description: string;
  symbol: string;
  type: TCollectionType;
  blockchain: TBlockchain;
  status: TCollectionStatus;
};
export type TSettingsResponse = {
  id: number;
  active: boolean;
  mintFees: TMintFee[];
  createDate: string;
  updateDate: string;
};
export type TUpdateMintFeeSettingsPayload = {
  mintFees: TMintFee[];
};
export type TMintFee = {
  marketplace: TMarketplace;
  blockchain: TBlockchain;
  price: number;
};

export type TEditNFTInfoPayload = {
  name: string;
  price: number;
  description: string;
  collectionId: number;
  status: TNFTStatus;
};
