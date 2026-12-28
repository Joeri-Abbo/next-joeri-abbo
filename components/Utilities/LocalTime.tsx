import {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";

export const TIME_ZONE = "Europe/Amsterdam";

export const formatLocalTime = (date: Date, locale: string) =>
    date.toLocaleTimeString(locale, {hour: "2-digit", minute: "2-digit", timeZone: TIME_ZONE});

// Renders nothing on the server and on first paint, so the static HTML never shows a stale time.
const LocalTime = () => {
    const {i18n} = useTranslation();
    const [now, setNow] = useState<Date | null>(null);

    useEffect(() => {
        setNow(new Date());
        const id = setInterval(() => setNow(new Date()), 30_000);
        return () => clearInterval(id);
    }, []);

    if (!now) return null;
    return (
        <>
            <span aria-hidden> · </span>
            <time dateTime={now.toISOString()} className="tabular-nums">{formatLocalTime(now, i18n.language)}</time>
        </>
    );
};

export default LocalTime;
