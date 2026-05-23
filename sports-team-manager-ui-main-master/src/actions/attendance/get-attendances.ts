"use server";

import { Attendance } from "@/types/attendance";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const getAttendances = async (
  searchParams?: any
): Promise<Result<{ data: Attendance[]; pageCount: number }>> => {
  try {
    const response = await axiosInterceptorInstance.get(`/attendances`, {
      params: searchParams,
    });
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response.data.message || "Failed to get attendances",
      data: {
        data: [],
        pageCount: 0,
      },
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
