import {useEffect, useState} from "react";
import Col6 from "../Utilities/Col6";
import Badge from "./Badge";
import Type from "./Type";

const PLACEHOLDERS = 12;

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

    return (
        <Col6>
            {!loaded ? (
                Array.from({length: PLACEHOLDERS}, (_, i) => (
                    <div key={i} aria-hidden className="m-auto h-[180px] w-[180px] animate-pulse rounded-2xl bg-gray-200/60 dark:bg-white/5"/>
                ))
            ) : badges.length > 0 ? (
                badges.map((badge: Type) => (
                    <Badge badge={badge} key={badge.id}/>
                ))
            ) : (
                <div>No badges to display</div>
            )}
        </Col6>
    )
}
export default Badges;
