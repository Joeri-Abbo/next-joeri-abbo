import {FormEvent, useEffect, useRef, useState} from "react";
import {useTranslation} from "react-i18next";
import Type from "../Project/Type";

type Props = {
    projects: Type[];
    skills: { title: string, items: string[] }[];
};

const COMMANDS = ["help", "whoami", "ls projects", "skills", "contact", "clear", "exit"];

const Terminal = (props: Props) => {
    const {t} = useTranslation();
    const [open, setOpen] = useState(false);
    const [input, setInput] = useState("");
    const [lines, setLines] = useState<string[]>([]);
    const outRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (outRef.current) outRef.current.scrollTop = outRef.current.scrollHeight;
    }, [lines]);

    const output = (cmd: string): string[] => {
        switch (cmd) {
            case "help":
                return [t('terminal.available'), ...COMMANDS.map((c) => "  " + c)];
            case "whoami":
                return ["Joeri Abbo", t('hero.location'), t('hero.intro')];
            case "ls projects":
                return props.projects.length ? props.projects.map((p) => p.title) : [t('projects.empty')];
            case "skills":
                return props.skills.map((g) => `${g.title}: ${g.items.join(", ")}`);
            case "contact":
                return ["LinkedIn: https://www.linkedin.com/in/joeri-abbo-43a457144/", "Email: joeriabbo@hotmail.com"];
            default:
                return [t('terminal.notFound', {cmd})];
        }
    };

    const onSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const cmd = input.trim().toLowerCase();
        setInput("");
        if (!cmd) return;
        if (cmd === "clear") return setLines([]);
        if (cmd === "exit") return setOpen(false);
        setLines((prev) => [...prev, "$ " + cmd, ...output(cmd)]);
    };

    if (!open) {
        return (
            <button type="button" onClick={() => setOpen(true)}
                    className="fixed bottom-6 right-6 z-50 rounded-lg border border-gray-700 bg-gray-950 px-4 py-2 font-mono text-sm text-green-400 shadow-lg transition-colors hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-blue-300">
                {t('terminal.open')}
            </button>
        );
    }

    return (
        <section aria-label={t('terminal.title')}
                 onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
                 className="fixed bottom-6 right-6 z-50 flex w-[min(92vw,34rem)] flex-col overflow-hidden rounded-2xl border border-gray-700 bg-gray-950 font-mono text-sm text-green-400 shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-800 px-4 py-2 text-gray-400">
                <span>{t('terminal.title')}</span>
                <button type="button" onClick={() => setOpen(false)} aria-label={t('terminal.close')}
                        className="rounded px-2 hover:text-white">
                    ✕
                </button>
            </div>
            <div ref={outRef} className="h-64 overflow-y-auto whitespace-pre-wrap break-words px-4 py-3">
                <p className="text-gray-500">{t('terminal.hint')}</p>
                {lines.map((line, i) => <div key={i}>{line}</div>)}
            </div>
            <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-gray-800 px-4 py-2">
                <span aria-hidden>$</span>
                <input autoFocus value={input} onChange={(e) => setInput(e.target.value)}
                       aria-label={t('terminal.title')} placeholder={t('terminal.placeholder')}
                       autoComplete="off" spellCheck={false}
                       className="flex-1 bg-transparent text-green-400 outline-none placeholder:text-gray-600"/>
            </form>
        </section>
    );
};

export default Terminal;
