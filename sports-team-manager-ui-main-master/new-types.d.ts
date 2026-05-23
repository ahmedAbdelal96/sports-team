import "next-auth";
import { User } from "./src/types/user";

declare module "next-auth" {
  interface Session {
    user: User & {
      id: string | null;
      name: string | null;
      avatar?: string | null;
      role: string;
      clubId?: string | null;
      teamId?: string | null;
    };
    token: string;
  }
}

declare module "@files-ui/react";
