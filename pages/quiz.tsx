import {useEffect, useState} from "react";
import Layout from "../sections/Layout";
import Seo from "../components/Seo";
import SectionTitle from "../components/Utilities/SectionTitle";
import Button from "../components/Utilities/Button";

// Edit the quiz here. Each answer points to one persona key.
type PersonaKey = "pipeline" | "container" | "infra" | "observer" | "tinkerer";

const PERSONAS: Record<PersonaKey, { name: string, icon: string, description: string }> = {
    pipeline: {name: "The Pipeline Perfectionist", icon: "🔁", description: "Every change should flow through a pipeline. If it is not automated, it is not done."},
    container: {name: "The Container Captain", icon: "🐳", description: "Everything runs in a container, and the orchestrator keeps the fleet in line."},
    infra: {name: "The Infrastructure Architect", icon: "🏗️", description: "Your infrastructure is code, versioned and reproducible from a single command."},
    observer: {name: "The Observability Oracle", icon: "🔭", description: "You want to know what is happening before anyone else does, with dashboards to prove it."},
    tinkerer: {name: "The Automation Tinkerer", icon: "🛠️", description: "Scripts, small tools and a bit of glue. Whatever solves the problem fastest wins."},
};

const QUESTIONS: { question: string, answers: { text: string, persona: PersonaKey }[] }[] = [
    {
        question: "A new feature is ready. What happens next?",
        answers: [
            {text: "It goes through the pipeline automatically, tests and all.", persona: "pipeline"},
            {text: "It gets packaged into a container and rolled out.", persona: "container"},
            {text: "The environment it needs is already defined as code.", persona: "infra"},
            {text: "I check the dashboards to see how it behaves.", persona: "observer"},
        ],
    },
    {
        question: "Pick your favourite tool to work with.",
        answers: [
            {text: "A CI/CD server", persona: "pipeline"},
            {text: "Docker or Kubernetes", persona: "container"},
            {text: "Terraform or Ansible", persona: "infra"},
            {text: "Prometheus or Grafana", persona: "observer"},
        ],
    },
    {
        question: "Something breaks at 3 AM. What do you do first?",
        answers: [
            {text: "Roll back the last pipeline run.", persona: "pipeline"},
            {text: "Restart the pod and check the events.", persona: "container"},
            {text: "Rebuild the environment from code.", persona: "infra"},
            {text: "Look at the logs and the alerts.", persona: "observer"},
        ],
    },
    {
        question: "How do you feel about manual steps?",
        answers: [
            {text: "I automate them the moment I see them twice.", persona: "pipeline"},
            {text: "I wrap them in a container and move on.", persona: "container"},
            {text: "I write them down as code, no exceptions.", persona: "infra"},
            {text: "I measure how long they take first.", persona: "observer"},
        ],
    },
    {
        question: "Which sentence sounds most like you?",
        answers: [
            {text: "If it is not in the pipeline, it does not exist.", persona: "pipeline"},
            {text: "It works on my machine, so let's ship the container.", persona: "container"},
            {text: "Give me one repository and I will rebuild the whole platform.", persona: "infra"},
            {text: "Show me the graph and I will tell you what is wrong.", persona: "observer"},
        ],
    },
    {
        question: "Your ideal side project?",
        answers: [
            {text: "A release tool that deploys itself.", persona: "pipeline"},
            {text: "A small cluster running at home.", persona: "container"},
            {text: "A reusable module for every project I touch.", persona: "infra"},
            {text: "A status page with more metrics than anyone needs.", persona: "observer"},
        ],
    },
];

const SHARE_PARAM = "persona";

const isPersonaKey = (value: string | null): value is PersonaKey =>
    value !== null && Object.prototype.hasOwnProperty.call(PERSONAS, value);

// Most votes wins. On a tie, the persona that appears first in the answer list wins.
const pickPersona = (picks: PersonaKey[]): PersonaKey => {
    const counts = new Map<PersonaKey, number>();
    picks.forEach((p) => counts.set(p, (counts.get(p) ?? 0) + 1));
    let best: PersonaKey = picks[0];
    counts.forEach((count, key) => {
        if (count > (counts.get(best) ?? 0)) best = key;
    });
    return best;
};

export default function QuizPage() {
    const [picks, setPicks] = useState<PersonaKey[]>([]);
    const [sharedResult, setSharedResult] = useState<PersonaKey | null>(null);
    const [copied, setCopied] = useState(false);

    // Shared links look like /quiz?persona=pipeline. Read it on the client (static export).
    useEffect(() => {
        const value = new URLSearchParams(window.location.search).get(SHARE_PARAM);
        if (isPersonaKey(value)) setSharedResult(value);
    }, []);

    const finished = picks.length === QUESTIONS.length;
    const result = sharedResult ?? (finished ? pickPersona(picks) : null);
    const shareUrl = result ? `/quiz?${SHARE_PARAM}=${result}` : "";

    const answer = (persona: PersonaKey) => {
        setSharedResult(null);
        setPicks((prev) => [...prev, persona]);
    };

    const restart = () => {
        setPicks([]);
        setSharedResult(null);
        setCopied(false);
        window.history.replaceState(null, "", "/quiz");
    };

    const share = async () => {
        const absoluteUrl = window.location.origin + shareUrl;
        if (navigator.share) {
            try {
                await navigator.share({title: "DevOps persona quiz", text: `I am ${PERSONAS[result!].name}`, url: absoluteUrl});
                return;
            } catch {
                // Cancelled or unsupported, fall back to copying the link.
            }
        }
        await navigator.clipboard.writeText(absoluteUrl);
        setCopied(true);
    };

    return (
        <Layout>
            <Seo title="DevOps persona quiz" description="Answer six short questions and find out which DevOps persona you are." path="/quiz"/>
            <main>
                <SectionTitle as="h1" subtitle="Six questions. One DevOps persona.">
                    Which DevOps tool are you?
                </SectionTitle>

                <div className="mx-auto max-w-2xl pb-16">
                    {result ? (
                        <div className="rounded-3xl border border-blue-500/30 bg-white/70 p-8 text-center shadow-xl shadow-blue-500/10 dark:bg-white/[0.03]">
                            <span className="text-5xl">{PERSONAS[result].icon}</span>
                            <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-blue-500">Your persona</p>
                            <h2 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">{PERSONAS[result].name}</h2>
                            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">{PERSONAS[result].description}</p>
                            <div className="mt-8 flex flex-wrap justify-center gap-4">
                                <Button href={shareUrl} variant="secondary">Link to this result</Button>
                                <button type="button" onClick={share}
                                        className="inline-flex items-center justify-center rounded-lg bg-blue-500 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-800">
                                    {copied ? "Link copied" : "Share result"}
                                </button>
                            </div>
                            <button type="button" onClick={restart}
                                    className="mt-6 text-sm font-medium text-blue-600 hover:underline dark:text-blue-400">
                                Take the quiz again
                            </button>
                        </div>
                    ) : (
                        <div className="rounded-3xl border border-gray-200/70 bg-white/70 p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.03] sm:p-8">
                            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                                Question {picks.length + 1} of {QUESTIONS.length}
                            </p>
                            <h2 className="mt-2 text-xl font-semibold text-gray-900 dark:text-white">
                                {QUESTIONS[picks.length].question}
                            </h2>
                            <div className="mt-6 flex flex-col gap-3">
                                {QUESTIONS[picks.length].answers.map((a) => (
                                    <button key={a.text} type="button" onClick={() => answer(a.persona)}
                                            className="rounded-2xl border border-gray-200 bg-white px-5 py-3 text-left text-gray-700 transition-colors hover:border-blue-500 hover:bg-blue-500/10 hover:text-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:border-white/10 dark:bg-white/5 dark:text-gray-200 dark:hover:text-white dark:focus:ring-blue-800">
                                        {a.text}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </Layout>
    );
}
