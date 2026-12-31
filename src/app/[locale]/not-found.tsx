"use client";
import { useLanguage } from "@/components/language-provider";
import { localizeTree } from "@/lib/i18n";
import Link from "next/link";
export default function NotFound() {
  const language = useLanguage();
  return localizeTree(
    <main id="main" className="shell error-page">
      <h1>Page not found</h1>
      <p>
        The address may have changed. Everything is reachable from the home
        page.
      </p>
      <Link className="button button-primary" href="/">
        Go to the home page
      </Link>
    </main>,
    language,
  );
}
