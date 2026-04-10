import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";

export const routing = defineRouting({
  // Забонҳое, ки сайти шумо дастгирӣ мекунад
  locales: ["en", "ru", "tj"],

  // Забони асосӣ вақте ки ягон забон интихоб нашудааст
  defaultLocale: "tj",
});

// Инҳоро экспорт мекунем, то ба ҷои <Link>-и оддии Next.js аз ин истифода барем
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
