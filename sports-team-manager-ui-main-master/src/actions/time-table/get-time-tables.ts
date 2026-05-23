"use server";

import { Result } from "@/types/response";
import { TimeTable } from "@/types/time-table";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const getTimeTables = async (
  searchParams?: any
): Promise<Result<{ data: TimeTable[]; pageCount: number }>> => {
  try {
    const response = await axiosInterceptorInstance.get(`/time-table`, {
      params: searchParams,
    });
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response.data.message,
      data: null,
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
