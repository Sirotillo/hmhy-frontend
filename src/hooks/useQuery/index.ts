import { useQuery } from "@tanstack/react-query";
import { useAxios } from "../useAxios";

interface QueryType {
  pathname: string;
  url: string;
  param?: object;
  enabled?: boolean; 
}

export const useQueryHandler = ({ pathname, url, param, enabled = true }: QueryType) => {
  const axios = useAxios();

  return useQuery({
    queryKey: [pathname, url], 
    queryFn: () => axios({ url, param }),
    enabled: enabled && !url.includes("null"), 
  });
};