"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

export default function LanguageSwitcher() {
  const params = useParams();
  const locale = params.locale;

  return (
    <div className="flex gap-2 text-sm font-medium">
      <Link href="/ms" className={locale === "ms" ? "text-indigo-600" : ""}>
        🇲🇾 BM
      </Link>

      <Link href="/en" className={locale === "en" ? "text-indigo-600" : ""}>
        🇬🇧 EN
      </Link>
    </div>
  );
}