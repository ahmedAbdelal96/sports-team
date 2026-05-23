"use server";
import { Result } from "@/types/response";
import { Role } from "@/types/role";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const getRoles = async (searchParams?: any): Promise<Result<Role[]>> => {
  try {
    const response = await axiosInterceptorInstance.get(`/roles`, {
      params: searchParams,
    });
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      data: [],
      message: error?.response?.data?.message || "Unexpected error",
      fieldErrors: error?.response?.data?.fieldErrors,
    };
  }
};
