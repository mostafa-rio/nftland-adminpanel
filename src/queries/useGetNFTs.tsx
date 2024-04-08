import { fetchNFTs } from "@/api/nft.api";
import { useQuery } from "@tanstack/react-query";

export default function () {
  return useQuery({
    queryKey: ["admin-nfts"],
    queryFn: async () => await fetchNFTs(),
  });
}
