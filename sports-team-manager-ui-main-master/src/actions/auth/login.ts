"use server";

import { Result } from "@/types/response";
import { User } from "@/types/user";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { LoginFormInput } from "@/utils/validators/login.schema";

export const login = async (
  data: LoginFormInput,
): Promise<
  Result<{
    token: string;
    user: User;
  }>
> => {
  try {
    const response = await axiosInterceptorInstance.post("/auth/login", data);
    console.log("[login] response:", response?.data);
    return response.data;
  } catch (error: any) {
    console.log("[login] error:", error?.response?.data || error?.message);
    return {
      status: false,
      data: null,
      message: error.response.data.message || "Failed to login",
      fieldErrors: error.response.data.fieldErrors || null,
    };
  }
};
