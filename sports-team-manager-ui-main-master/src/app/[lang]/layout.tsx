import { authOptions } from "@/app/api/auth/[...nextauth]/auth-options";
import AuthProvider from "@/app/api/auth/[...nextauth]/auth-provider";
import { inter, lexendDeca } from "@/app/fonts";
import NextProgress from "@/components/shared/next-progress";
import { siteConfig } from "@/config/site.config";
import ReactCookiesProvider from "@/providers/cookie-provider";
import ReactQueryProvider from "@/providers/react-query-provider";
import { cn } from "@/utils/class-names";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { dir } from "i18next";
import { getServerSession } from "next-auth/next";
import { ThemeProvider } from "next-themes";
import { Toaster } from "react-hot-toast";
import "reflect-metadata";
import { languages } from "../i18n/settings";
export const metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  icons: {
    icon: "/logo.png",
  },
};

export async function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

type Params = Promise<{ lang: string }>;

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Params;
}) {
  const { lang } = await params;
  const session = await getServerSession(authOptions);

  return (
    <div lang={lang} dir={dir(lang)} suppressHydrationWarning>
      <div
        suppressHydrationWarning
        className={cn(inter.variable, lexendDeca.variable, "font-inter")}
      >
        <AuthProvider session={session}>
          <ThemeProvider>
            <NextProgress />
            <ReactQueryProvider>
              <ReactCookiesProvider>
                {children}
                <Toaster position="top-center" reverseOrder={false} />
              </ReactCookiesProvider>
              <ReactQueryDevtools initialIsOpen={false} />
            </ReactQueryProvider>
          </ThemeProvider>
        </AuthProvider>
      </div>
    </div>
  );
}
