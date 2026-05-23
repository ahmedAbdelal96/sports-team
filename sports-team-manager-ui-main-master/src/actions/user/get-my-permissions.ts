"use server";

import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const getMyPermissions = async (
  searchParams?: any,
): Promise<Result<string[]>> => {
  try {
    const response = await axiosInterceptorInstance.get(`/user/permissions`, {
      params: searchParams,
    });
    return response.data;
  } catch (e: any) {
    return {
      status: false,
      data: [],
      message: e?.response?.data?.message || "Unexpected error",
      fieldErrors: e?.response?.data?.fieldErrors,
    };
  }
};
