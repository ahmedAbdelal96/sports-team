"use server";

import { routes } from "@/config/routes";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { UpdateAttendanceUserStatusInput } from "@/utils/validators/attendance.schema";
import { revalidatePath } from "next/cache";

export const updateAttendanceUserStatus = async (
  data: UpdateAttendanceUserStatusInput
): Promise<Result<string>> => {
  try {
    const response = await axiosInterceptorInstance.put(
      `/attendances/${data.attendanceId}/users/${data.userId}`,
      {
        status: data.status,
        checkInTime: data.checkInTime,
        checkOutTime: data.checkOutTime,
      }
    );
    revalidatePath(routes.attendance.details(data.attendanceId));
    revalidatePath(routes.attendance.home);
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message:
        error.response.data.message || "Failed to update attendance status",
      data: null,
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
