import { Permission } from "./permissions";
import { User } from "./user";

export type Role = {
  id: string;
  name: string;
  users: User[];
  permissions: Permission[];
  createdAt?: Date;
  updatedAt?: Date;
};
