import LanguageSwitcher from "@/app/i18n/language-switcher";
import { ThemeSwitcher } from "@/components/settings/theme-switcher";
import ProfileMenu from "./profile-menu";

export default function HeaderMenuRight({ lang }: { lang: string }) {
  return (
    <div className="ms-auto grid shrink-0 grid-cols-3 items-center gap-3 text-gray-700 xs:gap-3 xl:gap-4">
      <LanguageSwitcher lang={lang} />
      <ThemeSwitcher />
      <ProfileMenu lang={lang} />
    </div>
  );
}
