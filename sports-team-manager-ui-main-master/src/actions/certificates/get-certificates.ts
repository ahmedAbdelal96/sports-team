"use server";

import { Certificate } from "@/types/certificate";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const getCertificates = async (
  searchParams?: any
): Promise<Result<{ data: Certificate[]; pageCount: number }>> => {
  try {
    const response = await axiosInterceptorInstance.get(`/certificates`, {
      params: searchParams,
    });
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response.data.message || "Failed to get certificates",
      data: {
        data: [],
        pageCount: 0,
      },
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
