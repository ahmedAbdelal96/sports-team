"use server";

import { Injury } from "@/types/injury";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const getInjuries = async (
  searchParams?: any
): Promise<Result<{ data: Injury[]; pageCount: number }>> => {
  try {
    const response = await axiosInterceptorInstance.get(`/injury`, {
      params: searchParams,
    });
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
