"use server";
import { Permission } from "@/types/permissions";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const getPermissions = async (
  searchParams?: any
): Promise<Result<Permission[]>> => {
  try {
    const response = await axiosInterceptorInstance.get(`/permissions`, {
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
