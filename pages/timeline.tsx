import {useTranslation} from "react-i18next";
import Layout from "../sections/Layout";
import Seo from "../components/Seo";
import Timeline from "../components/Timeline/Timeline";
import SectionTitle from "../components/Utilities/SectionTitle";
import {readPublicJson} from "../lib/static-content";
import TimelineType from "../components/Timeline/Item/Type";

export async function getStaticProps() {
    return {props: {timeline: readPublicJson<TimelineType[]>("rest/en/timeline.json")}};
}

export default function TimelinePage({timeline}: { timeline: TimelineType[] }) {
    const {t, i18n} = useTranslation();

    return (
        <Layout>
            <Seo title={t('meta.timeline.title')} description={t('meta.timeline.description')} path="/timeline" ogImage="/og/timeline.png"/>
            <main>
                <SectionTitle as="h1" subtitle={t('sections.experienceSubtitle')}>
                    {t('sections.experienceTitle')}
                </SectionTitle>
                <Timeline src={"/rest/" + i18n.language + "/timeline.json"} initialData={timeline}/>
            </main>
        </Layout>
    )
}
