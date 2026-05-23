import { login } from "@/actions/auth/login";
import { routes } from "@/config/routes";
import { LoginFormInput } from "@/utils/validators/login.schema";
import { type NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { pagesOptions } from "./pages-options";
//TODO
export const authOptions: NextAuthOptions = {
  debug: true,
  pages: {
    ...pagesOptions,
  },
  session: {
    strategy: "jwt",
    maxAge: 24 * 60 * 60, // 24 hours
  },
  callbacks: {
    async session({ session, token }) {
      return {
        ...session,
        user: token.user,
        token: token.token,
      };
    },
    async jwt({ token, user }: any) {
      if (user) {
        const { role, ...rest } = user.user;
        const { permissions, ...restRole } = role;
        token.user = {
          id: rest.id,
          name: rest.name,
          email: rest.email,
          status: rest.status,
          phone: rest.phone,
          avatar: rest.avatar,
          gender: rest.gender,
          role: restRole,
        };
        token.token = user.token;
      }
      return token;
    },
    async redirect({ url, baseUrl }) {
      return `${baseUrl}${routes.analytics.home}`;
    },
  },
  providers: [
    CredentialsProvider({
      id: "credentials",
      name: "Credentials",
      credentials: {},
      async authorize(credentials: LoginFormInput) {
        const res = await login({
          userName: credentials.userName,
          password: credentials.password,
        });
        if (res.status) {
          const user = { user: res.data.user, token: res.data.token };
          return user as any;
        }
        throw new Error(res.message);
      },
    }),
  ],
};
