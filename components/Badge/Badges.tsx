import {useEffect, useState} from "react";
import Col6 from "../Utilities/Col6";
import Badge from "./Badge";
import Type from "./Type";

const PLACEHOLDERS = 12;

// Badges shown first. The rest sit behind "show all".
const FEATURED = new Set([
    'Log Configuration & Processing Learning Path',
    'Kubernetes Monitoring Learning Path',
    'Application Performance Monitoring Learning Path',
    'Log Querying & Analytics Learning Path',
    'Dashboards Learning Path',
    'Log Management Fundamentals',
    'Intermediate Kubernetes Operators',
    'Advanced Kubernetes Operators',
    'Getting Started with Microservices with Istio and IBM Cloud Kubernetes Service',
    'AWS Partner: Digital Sovereignty on AWS (Technical) - Training Badge',
    'AWS Partner: Digital Sovereignty Essentials - Training Badge',
    'Mission Critical Automation: Seller',
    'Mission Critical Automation: Technical Seller',
    'Cloud Security Engineer Learning Path',
    'Cloud Security Engineer - Cloud SIEM Learning Path',
    'Application Security Engineer Learning Path',
    'API Security Fundamentals (2 hours)',
    'Site Reliability Engineer Learning Path',
    'Well-Architected Proficient',
    'Containers & Kubernetes Essentials',
    'Discovery: Platform Engineer',
]);

type Props = {
    initialData?: Type[];
};

const Badges = (props: Props) => {
    const [badges, setBadges] = useState<Type[]>(props.initialData ?? []);
    const [loaded, setLoaded] = useState(!!props.initialData);
    const [loading, setLoading] = useState(false);
    useEffect(() => {
        if (!loading) {
            setLoading(true)
            fetch('3parties/credly.json', {
                headers: {
                    'Content-Type': 'application/json'
                },
            })
                .then((response) => response.json())
                .then((data) => {
                    setBadges(data)
                })
                .catch((error) => {
                    console.error('Error fetching badges:', error);
                })
                .finally(() => setLoaded(true));
        }
    }, [loading, badges]);

    if (!loaded) {
        return (
            <Col6>
                {Array.from({length: PLACEHOLDERS}, (_, i) => (
                    <div key={i} aria-hidden className="m-auto h-[180px] w-[180px] animate-pulse rounded-2xl bg-gray-200/60 dark:bg-white/5"/>
                ))}
            </Col6>
        )
    }

    if (badges.length === 0) {
        return <div>No badges to display</div>
    }

    const featured = badges.filter((badge) => FEATURED.has(badge.name));
    const rest = badges.filter((badge) => !FEATURED.has(badge.name));

    return (
        <>
            <Col6>
                {featured.map((badge: Type) => (
                    <Badge badge={badge} key={badge.id}/>
                ))}
            </Col6>
            {rest.length > 0 && (
                <details className="mt-8">
                    <summary className="cursor-pointer list-none text-center text-sm font-medium text-blue-600 hover:underline dark:text-blue-400">
                        Show all {rest.length} more badges
                    </summary>
                    <Col6>
                        {rest.map((badge: Type) => (
                            <Badge badge={badge} key={badge.id}/>
                        ))}
                    </Col6>
                </details>
            )}
        </>
    )
}
export default Badges;
