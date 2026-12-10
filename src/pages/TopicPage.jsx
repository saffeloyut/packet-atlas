import { Link, useOutletContext, useParams } from "react-router";
import { PageTitle } from "../components/PageTitle";
import { TopicLink } from "../components/TopicLink";
import { sectionPath, topicPath } from "../data/catalog";
import { NotFoundPage } from "./NotFoundPage";

export function TopicPage() {
  const section = useOutletContext();
  const { topicId } = useParams();
  const index = section.topics.findIndex(({ id }) => id === topicId);
  if (index < 0) return <NotFoundPage />;

  const topic = section.topics[index];
  const next = section.topics[index + 1];

  return (
    <>
      <PageTitle title={topic.name} />
      <article>
        <header className="page-head">
          <h1>{topic.name}</h1>
          <p className="lede">{topic.description}</p>
        </header>
        <section className="topic-example" aria-labelledby="example-title">
          <h2 id="example-title">Пример из практики</h2>
          <p>{topic.example}</p>
        </section>
        <section className="callout" aria-labelledby="related-title">
          <h2 id="related-title">Связанные темы</h2>
          <div className="related">{topic.related.map((name) => <TopicLink key={name} name={name} />)}</div>
        </section>
      </article>
      <nav className="page-end" aria-label="Навигация по темам">
        <Link className="button secondary" to={sectionPath(section)}>Все темы раздела</Link>
        {next && <Link className="button primary" to={topicPath(section, next)}>Далее · {next.name}</Link>}
      </nav>
    </>
  );
}
