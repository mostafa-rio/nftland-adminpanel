import { TNFTStatus, TTransactionStatus } from "@/types/Entities";
import toast from "react-hot-toast";
import { NFTStatusTranslations } from "./constants";

export async function copyToClipboard(content: string, message?: string) {
  if (navigator) {
    await navigator.clipboard.writeText(content);
    if (message) toast.success(message);
  }
}

export function getFileUrl(fileId: string | number) {
  return import.meta.env.VITE_BASE_API_URL + "/file/download/" + fileId;
}

export function translateNFTStatus(status: TNFTStatus) {
  return NFTStatusTranslations[status];
}

export function translateTransactioStatus(status: TTransactionStatus) {
  const translations = {
    [TTransactionStatus.CONFLICT]: "ناموفق",
    [TTransactionStatus.FAILED]: "ناموفق",
    [TTransactionStatus.NEW]: "ناموفق",
    [TTransactionStatus.SUCCESS]: "موفق",
    [TTransactionStatus.VERIFIED]: "موفق",
  };
  return translations[status];
}
