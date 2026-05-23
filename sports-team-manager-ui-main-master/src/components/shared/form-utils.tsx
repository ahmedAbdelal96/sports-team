"use client";

import { countries } from "@/data/countries";
import { cn } from "@/utils/class-names";
import Image from "next/image";

// form block wrapper
export function FormBlockWrapper({
  title,
  description,
  children,
  className,
}: React.PropsWithChildren<{
  title: string;
  description?: string;
  className?: string;
}>) {
  return (
    <section className={cn("@5xl:grid @5xl:grid-cols-6", className)}>
      <header className="col-span-2 mb-6 @5xl:mb-0">
        <h5 className="font-semibold">{title}</h5>
        {description ? (
          <p className="mt-1 text-sm text-gray-500">{description}</p>
        ) : null}
      </header>
      <div className="col-span-4 grid grid-cols-2 gap-3 @lg:gap-4 @2xl:gap-5">
        {children}
      </div>
    </section>
  );
}

export function CountryFlag(value: string) {
  if (!value) return null;
  const country = countries.find((c) => c.value === value);
  const name = country ? country.label : value;

  return (
    <div className="ms-6 flex items-center gap-2">
      <figure className="relative h-10 w-10">
        <Image
          fill
          quality={100}
          alt={`${name} Flag icon`}
          className="object-contain"
          src={`https://flagcdn.com/${value.toLowerCase()}.svg`}
        />
      </figure>
      <span className="whitespace-nowrap">{name}</span>
    </div>
  );
}
