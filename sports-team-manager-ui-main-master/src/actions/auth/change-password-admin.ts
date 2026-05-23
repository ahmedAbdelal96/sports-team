"use server";

import { Result } from "@/types/response";
import { User } from "@/types/user";
import axiosInterceptorInstance from "@/utils/axiosConfig";

export const changePasswordAdmin = async (
  data: any
): Promise<
  Result<{
    token: string;
    user: User;
  }>
> => {
  try {
    const response = await axiosInterceptorInstance.patch(
      "/auth/admin-change-password",
      data
    );
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      data: null,
      message: error.response.data.message || "Failed to login",
      fieldErrors: error.response.data.fieldErrors || null,
    };
  }
};
