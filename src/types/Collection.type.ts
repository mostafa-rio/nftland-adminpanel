import { TAdminNFTsNFTItem, TUser } from "./Entities";

export type TCollection = {
  id: number;
  name: string;
  symbol: string;
  type: string;
  blockchain: string;
  description: string;
  imageId: string;
  image: TCollectionImage;
  coverId: string;
  cover: TCollectionImage;
  userId: number;
  user: TUser;
  nfts: TAdminNFTsNFTItem[];
  tokenAddress: string;
  owner: string;
  mintDate: string;
  createDate: string;
  updateDate: string;
};
type TCollectionImage = {
  id: string;
  title: string;
  size: number;
  mimetype: string;
  storage: string;
  userId: number;
  user: TUser;
  createDate: string;
};
