"use server";

import { ResetPassword } from "@/types";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const resetPassword = async (
  data: ResetPassword
): Promise<Result<string>> => {
  try {
    const response = await axiosInterceptorInstance.post(
      "/auth/reset-password",
      data
    );
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      data: null,
      message: error.response.data.message || "Failed to reset password",
      fieldErrors: error.response.data.fieldErrors || null,
    };
  }
};
