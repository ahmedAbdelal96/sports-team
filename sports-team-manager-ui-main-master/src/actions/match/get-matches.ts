"use server";

import { Match } from "@/types/match";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const getMatches = async (
  searchParams?: any
): Promise<Result<{ data: Match[]; pageCount: number }>> => {
  try {
    const response = await axiosInterceptorInstance.get(`/match`, {
      params: searchParams,
    });
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response?.data?.message || "Failed to get matches",
      data: {
        data: [],
        pageCount: 0,
      },
      fieldErrors: error.response?.data?.fieldErrors,
    };
  }
};
