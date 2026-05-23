"use server";

import { Result } from "@/types/response";
import { User } from "@/types/user";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const getUsers = async (
  searchParams?: any
): Promise<Result<{ data: User[]; pageCount: number }>> => {
  try {
    const response = await axiosInterceptorInstance.get(`/user`, {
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
