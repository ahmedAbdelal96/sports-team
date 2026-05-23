"use server";

import { League } from "@/types/league";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const getLeagues = async (
  searchParams?: any
): Promise<Result<{ data: League[]; pageCount: number }>> => {
  try {
    const response = await axiosInterceptorInstance.get(`/league`, {
      params: searchParams,
    });
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response?.data?.message || "Failed to get leagues",
      data: {
        data: [],
        pageCount: 0,
      },
      fieldErrors: error.response?.data?.fieldErrors,
    };
  }
};
