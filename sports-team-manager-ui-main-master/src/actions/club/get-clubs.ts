"use server";
import { Club } from "@/types/club";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const getClubs = async (
  searchParams?: any
): Promise<
  Result<{
    data: Club[];
    pageCount: number;
  }>
> => {
  try {
    const response = await axiosInterceptorInstance.get(`/club`, {
      params: searchParams,
    });
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      data: {
        data: [],
        pageCount: 0,
      },
      message: error.response.data.message,
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
