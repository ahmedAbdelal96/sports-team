"use client";

import { useTranslation } from "@/app/i18n/client";
import { siteConfig } from "@/config/site.config";
import { cn } from "@/utils/class-names";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PiArrowLineRight } from "react-icons/pi";

function AuthNavLink({
  href,
  children,
}: React.PropsWithChildren<{
  href: string;
}>) {
  const pathname = usePathname();
  function isActive(href: string) {
    if (pathname === href) {
      return true;
    }
    return false;
  }

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-x-1 rounded-3xl p-2 py-1 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-200 md:px-4 md:py-2.5 [&>svg]:w-4 [&>svg]:text-gray-500",
        isActive(href) ? "bg-gray-100 text-gray-900 [&>svg]:text-gray-900" : " "
      )}
    >
      {children}
    </Link>
  );
}

export default function AuthWrapper({
  children,
  title,
  isSocialLoginActive = false,
  isSignIn = false,
  className = "",
  lang,
}: {
  children: React.ReactNode;
  title?: string;
  isSocialLoginActive?: boolean;
  isSignIn?: boolean;
  className?: string;
  lang: string;
}) {
  const { t } = useTranslation(lang!, "auth");
  return (
    <div className="flex min-h-screen w-full flex-col justify-between">
      <AuthHeader lang={lang} />

      <div className="flex w-full flex-col justify-center px-5">
        <div
          className={cn(
            "mx-auto w-full max-w-md py-12 md:max-w-lg lg:max-w-xl 2xl:pb-8 2xl:pt-2",
            className
          )}
        >
          <div className="flex flex-col items-center">
            <h2 className="mb-7 text-center text-[28px] font-bold leading-snug md:text-3xl md:!leading-normal lg:mb-10 lg:text-4xl">
              {title ? (
                t(title)
              ) : (
                <>
                  {t("auth-trouble-sign-in")}{" "}
                  <br className="hidden sm:inline-block" />{" "}
                  {t("auth-reset-password")}
                </>
              )}
            </h2>
          </div>
          {children}
        </div>
      </div>

      <AuthFooter lang={lang} />
    </div>
  );
}

function AuthHeader({ lang }: { lang?: string }) {
  const { t } = useTranslation(lang!, "common");
  return (
    <header className="flex items-center justify-between p-4 lg:px-16 lg:py-6 2xl:px-24">
      <Link href={"/"}>
        <Image //TODO : change image and URL
          src={"/logo.png"}
          alt={siteConfig.title}
          width={100}
          height={100}
        />
      </Link>
      <div className="flex items-center space-x-2 md:space-x-4">
        <AuthNavLink href={"/"}>
          <PiArrowLineRight className="h-4 w-4" />
          <span>{t("text-home")}</span>
        </AuthNavLink>
      </div>
    </header>
  );
}

const footerMenu = [
  //TODO : change links
  {
    name: "text-help",
    href: "#",
  },
  {
    name: "text-privacy",
    href: "#",
  },
  {
    name: "text-terms",
    href: "#",
  },
];

function AuthFooter({ lang }: { lang?: string }) {
  const { t } = useTranslation(lang!, "common");
  return (
    <footer className="flex flex-col-reverse items-center justify-between px-4 py-5 lg:flex-row lg:px-16 lg:py-6 2xl:px-24 2xl:py-10">
      <div className="text-center leading-relaxed text-gray-500 lg:text-start">
        © Copyright 2024. Dashboard by{" "}
        <Link
          href="#" //TODO
          className="font-medium transition-colors hover:text-primary"
        >
          Karim Ayman
        </Link>
        , all rights reserved.
      </div>
      <div className="-mx-2.5 flex items-center justify-end pb-3 font-medium text-gray-700 lg:w-1/2 lg:pb-0">
        {footerMenu.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="px-2.5 py-1.5 transition-colors hover:text-primary"
          >
            {t(item.name)}
          </Link>
        ))}
      </div>
    </footer>
  );
}
