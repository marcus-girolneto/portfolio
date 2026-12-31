"use client";
import { usePathname, useRouter } from "next/navigation";
import { Check, ChevronDown, Languages } from "lucide-react";
import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { localeNames, locales, translate, type Locale } from "@/lib/i18n";
import { LocaleFlag } from "./locale-flag";
import { useLanguage } from "./language-provider";
const subscribe = () => () => {};
function saveLocalePreference(target: Locale) {
  document.cookie = `portfolio-locale=${target};path=/;max-age=31536000;SameSite=Lax`;
}
export function Preferences() {
  const language = useLanguage();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const languageButton = useRef<HTMLButtonElement>(null);
  const id = useId();
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const label = (text: string) => translate(language, text);
  function close(restoreFocus = false) {
    if (restoreFocus) languageButton.current?.focus();
    setOpen(false);
  }
  useEffect(() => {
    if (!open) return;
    menu.current
      ?.querySelector<HTMLButtonElement>('[aria-checked="true"]')
      ?.focus();
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target))
        setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);
  function menuKeys(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      close(true);
      return;
    }
    if (event.key === "Tab") {
      close(true);
      return;
    }
    const items = [
      ...event.currentTarget.querySelectorAll<HTMLButtonElement>(
        '[role="menuitemradio"]',
      ),
    ];
    const index = items.indexOf(document.activeElement as HTMLButtonElement);
    const next =
      event.key === "ArrowDown"
        ? (index + 1) % items.length
        : event.key === "ArrowUp"
          ? (index + items.length - 1) % items.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? items.length - 1
              : -1;
    if (next >= 0) {
      event.preventDefault();
      items[next]?.focus();
    } else if (
      event.key.length === 1 &&
      !event.altKey &&
      !event.ctrlKey &&
      !event.metaKey &&
      event.key !== " "
    ) {
      const ordered = [...items.slice(index + 1), ...items.slice(0, index + 1)];
      const match = ordered.find((item) =>
        item.textContent
          ?.trim()
          .toLocaleLowerCase()
          .startsWith(event.key.toLocaleLowerCase()),
      );
      if (match) {
        event.preventDefault();
        match.focus();
      }
    }
  }
  function triggerKeys(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
    }
  }
  function changeLanguage(target: Locale) {
    close(true);
    if (target === language.locale) return;
    const suffix = pathname.replace(/^\/(en|pt|es|de|fr|zh)(?=\/|$)/, "");
    saveLocalePreference(target);
    router.push(
      `/${target}${suffix}${window.location.search}${window.location.hash}`,
    );
  }
  return (
    <div className="preferences" ref={root}>
      <div className="preference-control">
        <button
          ref={languageButton}
          className="preference-trigger"
          aria-label={label("Language")}
          aria-haspopup="menu"
          aria-expanded={open}
          aria-controls={open ? `${id}-languages` : undefined}
          disabled={!hydrated}
          onClick={() => setOpen(!open)}
          onKeyDown={(event) => triggerKeys(event)}
        >
          <LocaleFlag locale={language.locale} />
          <span className="preference-code">
            {language.locale.toUpperCase()}
          </span>
          <ChevronDown size={12} className="preference-chevron" />
        </button>
        {open && (
          <div
            className="preference-popover language-popover"
            ref={menu}
            onKeyDown={menuKeys}
          >
            <div className="preference-heading">
              <Languages size={13} />
              {label("Language")}
            </div>
            <div
              role="menu"
              id={`${id}-languages`}
              aria-label={label("Language")}
            >
              {locales.map((locale) => (
                <button
                  key={locale}
                  type="button"
                  role="menuitemradio"
                  aria-checked={locale === language.locale}
                  className="preference-option"
                  tabIndex={-1}
                  onClick={() => changeLanguage(locale)}
                >
                  <LocaleFlag locale={locale} />
                  <span className="preference-option-name" lang={locale}>
                    {localeNames[locale]}
                  </span>
                  <span className="preference-option-code" aria-hidden="true">
                    {locale.toUpperCase()}
                  </span>
                  {locale === language.locale && (
                    <Check size={14} className="preference-check" />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
