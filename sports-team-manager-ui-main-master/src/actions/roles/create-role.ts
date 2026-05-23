"use server";

import { routes } from "@/config/routes";
import { Result } from "@/types/response";
import { Role } from "@/types/role";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { RoleFormInput } from "@/utils/validators/roles.schema";
import { revalidatePath } from "next/cache";

export const createRole = async (
  data: RoleFormInput,
): Promise<Result<Role>> => {
  try {
    const response = await axiosInterceptorInstance.post(`/roles`, data);
    revalidatePath(routes.role.home);
    return response.data;
  } catch (e: any) {
    return {
      status: false,
      data: null,
      message: e?.response?.data?.message || "Unexpected error",
      fieldErrors: e?.response?.data?.fieldErrors,
    };
  }
};
