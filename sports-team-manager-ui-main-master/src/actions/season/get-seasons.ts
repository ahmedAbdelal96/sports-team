"use server";

import { Result } from "@/types/response";
import { Season } from "@/types/season";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const getSeasons = async (
  searchParams?: any
): Promise<Result<{ data: Season[]; pageCount: number }>> => {
  try {
    const response = await axiosInterceptorInstance.get("/season", {
      params: searchParams,
    });
    return response.data;
  } catch (error) {
    return {
      status: false,
      data: {
        data: [],
        pageCount: 0,
      },
      message: "Failed to get seasons",
    };
  }
};
