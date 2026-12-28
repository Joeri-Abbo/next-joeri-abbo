import {useTranslation} from "react-i18next";
import Layout from "../sections/Layout";
import Seo from "../components/Seo";
import Projects from "../components/Project/Projects";
import SectionTitle from "../components/Utilities/SectionTitle";
import {readPublicJson} from "../lib/static-content";
import Type from "../components/Project/Type";

export async function getStaticProps() {
    return {props: {projects: readPublicJson<Type[]>("rest/en/projects.json")}};
}

export default function ProjectsPage({projects}: { projects: Type[] }) {
    const {t, i18n} = useTranslation();

    return (
        <Layout>
            <Seo title={t('meta.projects.title')} description={t('meta.projects.description')} path="/projects" ogImage="/og/projects.png"/>
            <main>
                <SectionTitle as="h1" subtitle={t('sections.projectsSubtitle')}>
                    {t('sections.projectsTitle')}
                </SectionTitle>
                <Projects src={"/rest/" + i18n.language + "/projects.json"} initialData={projects}/>
            </main>
        </Layout>
    )
}
