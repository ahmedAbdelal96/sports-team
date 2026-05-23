"use server";

import { Hall } from "@/types/hall";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const getHalls = async (
  searchParams?: any
): Promise<Result<{ data: Hall[]; pageCount: number }>> => {
  try {
    const response = await axiosInterceptorInstance.get("/hall", {
      params: searchParams,
    });
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response.data.message || "Failed to get halls",
      data: {
        data: [],
        pageCount: 0,
      },
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
