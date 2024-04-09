import { TAdminNFTsNFTItem } from "./Entities";

export type TFetchNFTsResponse = {
  count: number;
  items: TAdminNFTsNFTItem[];
};

export type TCreateAdminPayload = {
  mobile: string;
  password: string;
  isActive: boolean;
};
