"use server";

import { Regulation } from "@/types/regulation";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const getRegulations = async (
  searchParams?: any
): Promise<Result<{ data: Regulation[]; pageCount: number }>> => {
  try {
    const response = await axiosInterceptorInstance.get(
      `/regulations-and-laws`,
      {
        params: searchParams,
      }
    );
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response.data.message,
      data: {
        data: [],
        pageCount: 0,
      },
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
