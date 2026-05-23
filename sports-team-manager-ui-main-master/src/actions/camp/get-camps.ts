"use server";
import { Camp } from "@/types/camp";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const getCamps = async (
  searchParams?: any
): Promise<Result<{ data: Camp[]; pageCount: number }>> => {
  try {
    const response = await axiosInterceptorInstance.get(`/camp`, {
      params: searchParams,
    });
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response.data.message || "Failed to get camps",
      data: null,
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
