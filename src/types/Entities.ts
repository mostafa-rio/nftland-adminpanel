export type TTransactionItem = {
  id: string;
  status: TTransactionStatus;
  type: string;
  nftId: number;
  amount: string;
  authority: string;
  ip: string;
  userId: number;
  metadata: Metadata;
  payDate: string;
  createDate: string;
  updateDate: string;
};
export enum TTransactionStatus {
  NEW = "NEW",
  CONFLICT = "CONFLICT",
  FAILED = "FAILED",
  SUCCESS = "SUCCESS",
  VERIFIED = "VERIFIED",
}

type Metadata = {
  paymentResult: PaymentResult;
};

type PaymentResult = {
  Authority: string;
  Status: TTransactionStatus;
};

export type TLoginResponse = {
  refresh_token: string;
  access_token: string;
  user: {
    code: string;
    createdDate: string;
    deleteDate: string;
    firstName: string;
    freeMintReward: string;
    id: number;
    lastName: string;
    mobile: string;
    refererId: string;
    updateDate: string;
  };
};

export type TUserProfileResponse = {
  user: {
    id: number;
    code: string;
    mobile: string;
    firstName: string;
    lastName: string;
    freeMintReward: number;
    refererId: number;
    createDate: string;
    updateDate: string;
    deleteDate?: any;
  };
};

export type TTransactionsResponse = {
  count: number;
  items: TTransactionItem[];
};

export type TVerifySignUp = (
  mobile: string,
  referralCode: string,
  code: string,
  firstName: string,
  lastName: string
) => Promise<TLoginResponse>;

export type ISubmitNFTPayload = {
  name: string;
  price: number;
  description: string;
  collectionId: number;
  fileId: number;
  marketplace: TMarketplace;
};

export type TCreateCollectionPayload = {
  name: string;
  symbol: string;
  type: TCollectionType;
  blockchain: TBlockchain;
  shorturl: string;
  description: string;
  imageId: number;
  coverId: number;
};

export type TFileUploadImageResponse = {
  createDate: string;
  id: number;
  mimetype: string;
  name: string;
  size: number;
  title: string;
  userId: number;
};

export type TPayNFTPayload = {
  nftId: number;
  paymentMethod: TNFTPaymentMethod;
};

export enum TNFTPaymentMethod {
  Direct = "Direct",
  Wallet = "Wallet",
  Free = "Free",
}

export enum TCollectionType {
  ERC721 = "ERC-721",
  ERC1155 = "ERC-1155",
}

export enum TBlockchain {
  Polygon = "Polygon",
  Ethereum = "ETH",
}

export enum TMarketplace {
  OpenSea = "OpenSea",
  Rarible = "Rarible",
  NftOcean = "NftOcean",
}

export type TCollectionItem = {
  id: number;
  name: string;
  symbol: string;
  type: string;
  blockchain: string;
  shorturl: string;
  description: string;
  imageId: number;
  image: TImage;
  coverId: number;
  cover: TImage;
  userId: number;
  user: TUser;
  nfts: TNft[];
  createDate: string;
  updateDate: string;
};

export type TNft = {
  id: number;
  status: TNFTStatus;
  type: string;
  name: string;
  description: string;
  price: number;
  marketplace: string;
  collectionId: number;
  collection: string;
  fileId: number;
  file: TImage;
  mintedNftId: number;
  mintedNft: MintedNft;
  userId: number;
  user: TUser;
  createDate: string;
  updateDate: string;
};

export type TAdminNFTsNFTItem = {
  id: number;
  status: string;
  type: string;
  name: string;
  description: string;
  price: number;
  marketplace: string;
  collectionId: number;
  fileId: string;
  userId: number;
  tokenId?: any;
  tokenAddress?: any;
  owner?: any;
  supply?: any;
  stock?: any;
  mintDate?: any;
  metadata?: any;
  createDate: string;
  updateDate: string;
};

export enum TNFTStatus {
  Submitted = "Submitted",
  Payed = "Payed",
  Minted = "Minted",
  OnSale = "OnSale",
  Sold = "Sold",
}

export type TMyNFTsResponse = TNft[];

export type TNFTOmitted = Omit<
  TNft,
  "collection" | "file" | "mintedNFT" | "user"
>;

export type MintedNft = {
  id: number;
  hash: string;
  nftId: number;
  nft: string;
  createDate: string;
  updateDate: string;
};

export type TImage = {
  id: number;
  name: string;
  title: string;
  size: number;
  mimetype: string;
  storage: string;
  userId: number;
  user: TUser;
};

export type TUser = {
  id: number;
  code: string;
  mobile: string;
  firstName: string;
  lastName: string;
  password: string;
  freeMintReward: number;
  refererId: number;
  referer: string;
  referralCodes: TReferralCode[];
  createDate: string;
  updateDate: string;
  deleteDate: string;
};

export type TReferralCode = {
  id: number;
  code: string;
  used: boolean;
  userId: number;
  user: string;
  createDate: string;
  updateDate: string;
};

export type TMintNFTResponse = {
  nft: TNFTOmitted;
  paymentMethods: PaymentMethods;
};

export type PaymentMethods = {
  Free: Free;
  Wallet: Wallet;
  Direct: Free;
};

interface Wallet {
  available: boolean;
  price?: any;
}

interface Free {
  available: boolean;
  price: number;
}

export type TPayNFTResponse = {
  ipgUrl?: string;
  nft: TNFTOmitted;
};

export type TAdminUser = {
  id: 1;
  mobile: string;
  isActive: boolean;
  createDate: string;
  updateDate: string;
  deleteDate: null;
};
export type TAuthUser = TAdminUser;
