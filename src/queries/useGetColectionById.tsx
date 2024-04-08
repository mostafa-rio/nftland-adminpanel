import { fetchCollectionById } from "@/api/collection.api";
import { useQuery } from "@tanstack/react-query";

export default function (id: number) {
  return useQuery({
    queryKey: ["get-collection-by-id", id],
    queryFn: async () => await fetchCollectionById(id),
  });
}
