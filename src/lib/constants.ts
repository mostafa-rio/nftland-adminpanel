import {
  TBlockchain,
  TCollectionStatus,
  TCollectionType,
  TNFTStatus,
} from "@/types/Entities";

export const globalTableJalaliFormat = "jYYYY/jM/jD HH:MM";
export const NFTStatusTranslations = {
  [TNFTStatus.Minted]: "مینت شده",
  [TNFTStatus.OnSale]: "در حالت فروش",
  [TNFTStatus.Payed]: "در انتظار مینت",
  [TNFTStatus.Sold]: "فروخته شده",
  [TNFTStatus.Submitted]: "پرداخت نشده",
  [TNFTStatus.Rejected]: "رد شده",
};
export const CollectionTypeTranslation = {
  [TCollectionType.ERC1155]: TCollectionType.ERC1155,
  [TCollectionType.ERC721]: TCollectionType.ERC721,
};

export const BlockchainNameTranslation = {
  [TBlockchain.Ethereum]: "Ethereum",
  [TBlockchain.Polygon]: "Polygon",
};

export const CollectionStatusTranslations = {
  [TCollectionStatus.Minted]: "مینت شده",
  [TCollectionStatus.Rejected]: "رد شده",
  [TCollectionStatus.Submitted]: "ذخیره شده در سیستم",
};
