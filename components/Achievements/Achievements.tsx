import {useEffect, useState} from "react";
import {useRouter} from "next/router";
import {useTranslation} from "react-i18next";

const STORAGE_KEY = "achievements";
const PAGE_BADGES: Record<string, string> = {"/projects": "projects", "/timeline": "timeline"};
const TOAST_MS = 12000;

const readUnlocked = (): string[] => {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
        return [];
    }
};

// Unlocks the badge for the current page and returns the badges that were newly unlocked.
export const unlockForPage = (pathname: string): string[] => {
    const id = PAGE_BADGES[pathname];
    const unlocked = readUnlocked();
    if (!id || unlocked.includes(id)) return [];
    const next = [...unlocked, id];
    if (next.includes("projects") && next.includes("timeline") && !next.includes("explorer")) {
        next.push("explorer");
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    return next.filter((badge) => !unlocked.includes(badge));
};

export default function Achievements() {
    const {pathname} = useRouter();
    const {t} = useTranslation();
    const [toast, setToast] = useState<string[]>([]);

    useEffect(() => {
        const newBadges = unlockForPage(pathname);
        if (newBadges.length === 0) return;
        setToast(newBadges);
        const timer = setTimeout(() => setToast([]), TOAST_MS);
        return () => clearTimeout(timer);
    }, [pathname]);

    if (toast.length === 0) return null;

    return (
        <div role="status" aria-live="polite"
             className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 rounded-2xl border border-gray-200 bg-white p-4 text-sm shadow-xl dark:border-gray-800 dark:bg-gray-900">
            <span className="font-semibold text-gray-900 dark:text-white">{t('achievements.unlocked')}</span>
            {toast.map((badge) => (
                <span key={badge}
                      className="rounded-full bg-blue-500/10 px-3 py-1 font-medium text-blue-600 dark:text-blue-400">
                    {t('achievements.badges.' + badge)}
                </span>
            ))}
        </div>
    );
}
