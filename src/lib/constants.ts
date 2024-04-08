import { TNFTStatus } from "@/types/Entities";

export const globalTableJalaliFormat = "jYYYY/jM/jD HH:MM";
export const NFTStatusTranslations = {
  [TNFTStatus.Minted]: "مینت شده",
  [TNFTStatus.OnSale]: "در حالت فروش",
  [TNFTStatus.Payed]: "در انتظار مینت",
  [TNFTStatus.Sold]: "فروخته شده",
  [TNFTStatus.Submitted]: "پرداخت نشده",
};
