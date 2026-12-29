import Link from "next/link";
import type { BreadcrumbItem } from "@/lib/schema";

export function Breadcrumbs({
  items,
  tone = "dark",
}: {
  items: BreadcrumbItem[];
  tone?: "light" | "dark";
}) {
  const isDark = tone === "dark";
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol
        className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-medium ${
          isDark ? "text-[#9DACCD]" : "text-[#5A6B82]"
        }`}
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-2">
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className={isDark ? "text-[#7CC4FF]/40" : "text-[#B8C7DC]"}
                >
                  /
                </span>
              )}
              {isLast ? (
                <span
                  aria-current="page"
                  className={
                    isDark
                      ? "text-[#FFFFFF] font-semibold"
                      : "text-[#062654] font-semibold"
                  }
                >
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.path}
                  className={`underline-offset-4 hover:underline transition-colors ${
                    isDark ? "hover:text-[#54CE95]" : "hover:text-[#145CC2]"
                  }`}
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
