"use server";

import { Attendance } from "@/types/attendance";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const getOneAttendance = async (
  id: string
): Promise<Result<Attendance>> => {
  try {
    const response = await axiosInterceptorInstance.get(`/attendances/${id}`);
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response.data.message || "Failed to get attendance",
      data: null,
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
