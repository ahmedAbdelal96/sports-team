"use server";

import { Result } from "@/types/response";
import { User } from "@/types/user";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const getUser = async (id: string): Promise<Result<User>> => {
  try {
    const response = await axiosInterceptorInstance.get(`/user/${id}`);
    return response.data;
  } catch (e: any) {
    return {
      status: false,
      data: null,
      message: e?.response?.data?.message || "Unexpected error",
      fieldErrors: e?.response?.data?.fieldErrors,
    };
  }
};
