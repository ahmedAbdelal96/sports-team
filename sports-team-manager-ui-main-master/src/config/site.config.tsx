import { LAYOUT_OPTIONS } from "@/config/enums";
import logoImg from "@public/logo.png";
import { Metadata } from "next";
import { OpenGraph } from "next/dist/lib/metadata/types/opengraph-types";

enum MODE {
  DARK = "dark",
  LIGHT = "light",
}

//TODO
export const siteConfig = {
  title: "Sports Team Manager - مدير الفرق الرياضية",
  description: `Sports Team Manager is a web application that helps you manage your sports teams with ease and efficiency - مدير الفرق الرياضية هو تطبيق ويب يساعدك على إدارة فرقك الرياضية بكل سهولة ويسر`,
  logo: logoImg,
  icon: logoImg,
  mode: MODE.LIGHT,
  layout: LAYOUT_OPTIONS.HYDROGEN,
  // TODO: favicon
};

//TODO
export const metaObject = (
  title?: string,
  openGraph?: OpenGraph,
  description: string = siteConfig.description
): Metadata => {
  return {
    title: title ? `${title} - Sports Team Manager` : siteConfig.title,
    description,
    openGraph: openGraph ?? {
      title: title ? `${title} - Sports Team Manager` : title,
      description,
      //TODO : url
      //TODO : FAVICON
      url: "https://sporttm.org",
      siteName: "Sports Team Manager", // https://developers.google.com/search/docs/appearance/site-names
      //TODO : url
      images: {
        url: "https://sporttm.org/logo.png",
        width: 1200,
        height: 630,
      },
      locale: "en_US",
      type: "website",
    },
  };
};
