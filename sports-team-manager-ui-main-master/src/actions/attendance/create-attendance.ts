"use server";

import { routes } from "@/config/routes";
import { Attendance } from "@/types/attendance";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { AttendanceFormInput } from "@/utils/validators/attendance.schema";
import { revalidatePath } from "next/cache";

export const createAttendance = async (
  data: AttendanceFormInput
): Promise<Result<Attendance>> => {
  try {
    const response = await axiosInterceptorInstance.post(`/attendances`, data);
    revalidatePath(routes.attendance.home);
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response.data.message || "Failed to create attendance",
      data: null,
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
