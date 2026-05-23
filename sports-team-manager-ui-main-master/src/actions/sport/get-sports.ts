"use server";
import { Result } from "@/types/response";
import { Sport } from "@/types/sport";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const getSports = async (
  searchParams?: any
): Promise<Result<{ data: Sport[]; pageCount: number }>> => {
  try {
    const response = await axiosInterceptorInstance.get(`/sport`, {
      params: searchParams,
    });
    return response.data;
  } catch (e: any) {
    return {
      status: false,
      data: {
        data: [],
        pageCount: 0,
      },
      message: e?.response?.data?.message || "Unexpected error",
      fieldErrors: e?.response?.data?.fieldErrors,
    };
  }
};
