"use server";

import { Contract } from "@/types/contract";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const getContracts = async (
  searchParams?: any
): Promise<Result<{ data: Contract[]; pageCount: number }>> => {
  try {
    const response = await axiosInterceptorInstance.get(`/contracts`, {
      params: searchParams,
    });
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response.data.message || "Failed to get contracts",
      data: null,
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
