"use client";

import { getCertificates } from "@/actions/certificates/get-certificates";
import { useQuery } from "@tanstack/react-query";

const useCertificates = (
  queryKey: string,
  params: any,
  enabled: boolean = true
) => {
  return useQuery({
    queryKey: [queryKey],
    queryFn: async () => {
      const response = await getCertificates(params);
      return response?.data?.data;
    },
    enabled: enabled,
  });
};

export default useCertificates;
