"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { BAR_COLOR, BAR_PX, DOCK_APPS, DOCK_COLOR, DOCK_PX, DOCK_SEPARATOR_COLOR, type DockAppId, dockIconBox, dockSeparatorBox, wallpaperCssUrl } from "./desktopArt";
import { AppWindow } from "./AppWindow";
import { LANGS, LOCALE, type Lang, getLanguage, setLanguage, subscribeLanguage as subscribeSiteLanguage, useLanguage } from "@/i18n/language";
import { strings } from "@/i18n/strings";

export const OWNER_NAME = "Alan Fresco";
const WALLPAPER = wallpaperCssUrl();

/** Between the date and the time in the top bar's clock. */
export const CLOCK_GAP = "  ";
/** Below this page width the top bar shows the time alone, beside the indicators. */
export const COMPACT_BAR_PX = 640; // Tailwind's `sm`
/** In the compact bar: from the end of the time to the first indicator. */
export const COMPACT_CLOCK_GAP_PX = 12; // the time's margin plus the language button's padding

/** Date and time the way the GNOME top bar writes them, in the site's language: "22 Nov  11:15". */
export function formatClock(date: Date) {
  const locale = LOCALE[getLanguage()];
  const day = date.toLocaleDateString(locale, { month: "short", day: "numeric" });
  const time = date.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });
  return `${day}${CLOCK_GAP}${time}`;
}

const subscribeClock = (notify: () => void) => {
  const id = window.setInterval(notify, 1000);
  return () => window.clearInterval(id);
};

/** The clock ticks every second and is rewritten in the new language as soon as it changes. */
const subscribeClockOrLanguage = (notify: () => void) => {
  const stopClock = subscribeClock(notify);
  const stopLanguage = subscribeSiteLanguage(notify);
  return () => {
    stopClock();
    stopLanguage();
  };
};

const subscribeOnline = (notify: () => void) => {
  window.addEventListener("online", notify);
  window.addEventListener("offline", notify);
  return () => {
    window.removeEventListener("online", notify);
    window.removeEventListener("offline", notify);
  };
};

type Battery = { level: number; charging: boolean };
type BatteryManager = Battery & EventTarget;

/** Battery of the visitor's device. Only Chromium browsers expose it; elsewhere this stays null. */
function useBattery() {
  const [battery, setBattery] = useState<Battery | null>(null);

  useEffect(() => {
    const getBattery = (navigator as Navigator & { getBattery?: () => Promise<BatteryManager> }).getBattery;
    if (!getBattery) return;
    let manager: BatteryManager | null = null;
    let cancelled = false;
    const read = () => manager && setBattery({ level: manager.level, charging: manager.charging });

    getBattery
      .call(navigator)
      .then((found) => {
        if (cancelled) return;
        manager = found;
        read();
        manager.addEventListener("levelchange", read);
        manager.addEventListener("chargingchange", read);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      manager?.removeEventListener("levelchange", read);
      manager?.removeEventListener("chargingchange", read);
    };
  }, []);

  return battery;
}

function NetworkIcon({ online }: { online: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
      <path d="M12 20.5 1.5 8.2C4.4 5.6 8 4 12 4s7.6 1.6 10.5 4.2L12 20.5z" opacity={online ? 1 : 0.35} />
      {!online && <path d="M4 3.5 20.5 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />}
    </svg>
  );
}

function SoundIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
      <path d="M3 9.5v5h3.8L12 19V5L6.8 9.5H3z" />
      <path d="M14.8 8.4a5 5 0 0 1 0 7.2M17.3 5.6a8.6 8.6 0 0 1 0 12.8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function BatteryIcon({ battery }: { battery: Battery | null }) {
  const level = battery?.level ?? 1;
  const fill = Math.max(1, Math.round(14 * level));
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
      <rect x="10" y="2" width="4" height="2.2" rx="0.6" />
      <rect x="7" y="4.6" width="10" height="17" rx="1.8" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <rect x="8.6" y={20 - fill} width="6.8" height={fill} rx="0.6" />
      {battery?.charging && <path d="M12.8 7.5 9.4 13.4h2.3l-.6 4.1 3.5-6h-2.3l.5-4z" fill={BAR_COLOR} stroke={BAR_COLOR} strokeWidth="0.4" />}
    </svg>
  );
}

function PowerIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
      <path d="M12 3v8" />
      <path d="M6.3 6.6a8 8 0 1 0 11.4 0" />
    </svg>
  );
}

/** Ubuntu-style desktop shown full page once the camera is inside the laptop screen. */
export function UbuntuDesktop({ active, onLeave }: { active: boolean; onLeave: () => void }) {
  const language = useLanguage();
  const t = strings[language];
  const clock = useSyncExternalStore(subscribeClockOrLanguage, () => formatClock(new Date()), () => "");
  const [day, time] = clock.split(CLOCK_GAP);
  const online = useSyncExternalStore(subscribeOnline, () => navigator.onLine, () => true);
  const battery = useBattery();
  const percent = battery ? `${Math.round(battery.level * 100)}%` : null;
  // Which top-bar menu is open: the system menu (power) or the language picker.
  const [menu, setMenu] = useState<"system" | "language" | null>(null);
  const [openApp, setOpenApp] = useState<DockAppId | null>(null);
  const separator = dockSeparatorBox();
  const trayRef = useRef<HTMLButtonElement>(null);
  const languageRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const closeMenu = () => setMenu(null);
  // The language menu hangs under its own indicator, right edges lined up.
  const [languageMenuRight, setLanguageMenuRight] = useState(0);
  const toggleMenu = (which: "system" | "language") => {
    const button = languageRef.current;
    const bar = button?.offsetParent as HTMLElement | null;
    if (which === "language" && button && bar) setLanguageMenuRight(bar.clientWidth - button.offsetLeft - button.offsetWidth);
    setMenu((open) => (open === which ? null : which));
  };
  // Same switch as picking a flag in the bedroom: the whole site, the room's flags included, follows it.
  const chooseLanguage = (lang: Lang) => {
    closeMenu();
    setLanguage(lang);
    languageRef.current?.focus();
  };
  const shutDown = () => {
    closeMenu();
    onLeave();
  };

  // Leaving the screen any other way (Esc) closes the menu too.
  const [wasActive, setWasActive] = useState(active);
  if (wasActive !== active) {
    setWasActive(active);
    if (!active) {
      closeMenu();
      setOpenApp(null);
    }
  }

  useEffect(() => {
    if (!menu) return;
    const opener = menu === "language" ? languageRef : trayRef;
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!menuRef.current?.contains(target) && !opener.current?.contains(target)) closeMenu();
    };
    // While the menu is open, Esc closes it instead of leaving the screen.
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.stopImmediatePropagation();
      closeMenu();
      opener.current?.focus();
    };
    window.addEventListener("pointerdown", onPointer);
    window.addEventListener("keydown", onKey, true);
    return () => {
      window.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("keydown", onKey, true);
    };
  }, [menu]);

  return (
    <div
      className="absolute inset-0 select-none bg-cover bg-center text-white"
      style={{ backgroundImage: WALLPAPER, fontFamily: "Ubuntu, system-ui, sans-serif" }}
    >
      {/* Top bar */}
      <header data-desktop-bar className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-3 text-[13px] font-semibold" style={{ background: BAR_COLOR, height: BAR_PX }}>
        <span>{OWNER_NAME}</span>
        {/* Centred, as on GNOME; on a phone there is no room for that, so the time alone sits by the indicators. */}
        <time className="whitespace-pre max-sm:mr-0.5 max-sm:ml-auto sm:absolute sm:left-1/2 sm:-translate-x-1/2" suppressHydrationWarning>
          {day && <span className="max-sm:hidden">{day + CLOCK_GAP}</span>}
          {time}
        </time>
        <div className="flex items-center gap-3">
          <button
            ref={languageRef}
            type="button"
            onClick={() => toggleMenu("language")}
            tabIndex={active ? 0 : -1}
            aria-haspopup="menu"
            aria-expanded={menu === "language"}
            aria-label={`${t.language}: ${t.languageNames[language]}`}
            title={`${t.language}: ${t.languageNames[language]}`}
            className={`relative -my-1 rounded-full px-2.5 py-1 after:absolute after:inset-x-0 after:-top-1 after:-bottom-3 hover:bg-white/15 focus-visible:outline-white ${menu === "language" ? "bg-white/20" : ""}`}
          >
            <span data-bar-item>{language}</span>
          </button>
          <button
            ref={trayRef}
            type="button"
            onClick={() => toggleMenu("system")}
            tabIndex={active ? 0 : -1}
            aria-haspopup="menu"
            aria-expanded={menu === "system"}
            aria-label={t.systemMenu}
            className={`relative -my-1 flex items-center gap-3 rounded-full px-2.5 py-1 after:absolute after:inset-x-0 after:-top-1 after:-bottom-3 hover:bg-white/15 focus-visible:outline-white ${menu === "system" ? "bg-white/20" : ""}`}
          >
            <span data-bar-item className="flex" title={online ? t.connected : t.offline} role="img" aria-label={online ? t.networkConnected : t.networkOffline}>
              <NetworkIcon online={online} />
            </span>
            <span data-bar-item className="flex" role="img" aria-label={t.sound}>
              <SoundIcon />
            </span>
            <span
              className="flex items-center gap-1"
              title={percent ? `${t.battery}: ${percent}${battery?.charging ? `, ${t.charging}` : ""}` : t.battery}
              role="img"
              aria-label={percent ? `${t.battery}: ${percent}` : t.battery}
            >
              <span data-bar-item className="flex">
                <BatteryIcon battery={battery} />
              </span>
              {percent && (
                <span data-bar-item className="font-medium">
                  {percent}
                </span>
              )}
            </span>
          </button>
        </div>
      </header>

      {/* Dock. Icons sit where the 3D display draws them, so the zoom lands on the same picture. */}
      <nav aria-label={t.dock} className="absolute bottom-0 left-0" style={{ background: DOCK_COLOR, top: BAR_PX, width: DOCK_PX }} />
      <div
        aria-hidden
        className="pointer-events-none absolute rounded-full"
        style={{ left: separator.x, top: separator.y, width: separator.width, height: separator.height, background: DOCK_SEPARATOR_COLOR }}
      />
      {DOCK_APPS.map((app, index) => {
        const box = dockIconBox(index);
        const running = openApp === app.id;
        return (
          <button
            key={app.id}
            type="button"
            onClick={() => setOpenApp(running ? null : app.id)}
            tabIndex={active ? 0 : -1}
            aria-label={app.name}
            aria-pressed={running}
            title={app.name}
            className="group absolute rounded-xl focus-visible:outline-white"
            style={{ left: box.x, top: box.y, width: box.size, height: box.size }}
          >
            <span className="absolute -inset-1 rounded-xl bg-white/0 transition-colors group-hover:bg-white/15" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={app.icon} alt="" draggable={false} className="relative h-full w-full" />
            {running && <span className="absolute top-1/2 -left-[7px] h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-[#e95420]" />}
          </button>
        );
      })}

      {/* The way out for visitors who know neither Linux nor the Esc shortcut: an arrow at the foot of the dock, its
          meaning written beside it. With an app open the text makes way for the window (Esc then closes that window),
          and the arrow stays. The 3D display does not draw it: it fades in with the page. */}
      <button
        type="button"
        onClick={shutDown}
        tabIndex={active ? 0 : -1}
        aria-label={t.backToBedroom}
        title={t.backToBedroom}
        className="group absolute bottom-3 flex items-center gap-5 rounded-full focus-visible:outline-white"
        style={{ left: (DOCK_PX - 44) / 2 }}
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/20 transition-colors group-hover:bg-white/35 group-active:bg-white/35">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
        </span>
        {!openApp && (
          <span className="rounded-full bg-black/45 px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors group-hover:bg-black/65">
            {t.backToBedroom} <span className="opacity-70 [@media(hover:none)]:hidden">(Esc)</span>
          </span>
        )}
      </button>

      {openApp && <AppWindow key={openApp} app={openApp} onClose={() => setOpenApp(null)} />}

      {/* Language picker under the language indicator, like GNOME's input source menu. */}
      {menu === "language" && (
        <div
          ref={menuRef}
          role="menu"
          aria-label={t.language}
          className="absolute z-20 w-48 rounded-2xl bg-[#2b2b2b] p-1.5 text-[13px] font-medium shadow-2xl ring-1 ring-white/10"
          style={{ top: BAR_PX + 6, right: languageMenuRight }}
        >
          {LANGS.map((lang) => (
            <button
              key={lang}
              type="button"
              role="menuitemradio"
              aria-checked={lang === language}
              autoFocus={lang === language}
              onClick={() => chooseLanguage(lang)}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-none"
            >
              <span className="w-7 text-white/60">{lang}</span>
              <span className="flex-1">{t.languageNames[lang]}</span>
              {lang === language && <span aria-hidden>✓</span>}
            </button>
          ))}
        </div>
      )}

      {/* System menu under the status icons: only the power button, which leaves the screen. */}
      {menu === "system" && (
        <div
          ref={menuRef}
          role="menu"
          aria-label={t.systemMenu}
          className="absolute right-2 z-20 w-60 rounded-2xl bg-[#2b2b2b] p-1.5 text-[13px] font-medium shadow-2xl ring-1 ring-white/10"
          style={{ top: BAR_PX + 6 }}
        >
          <button
            type="button"
            role="menuitem"
            autoFocus
            onClick={shutDown}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-none"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
              <PowerIcon />
            </span>
            {t.backToBedroom}
          </button>
        </div>
      )}
    </div>
  );
}
