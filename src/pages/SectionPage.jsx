import { Link, useOutletContext, useSearchParams } from "react-router";
import { PageTitle } from "../components/PageTitle";
import { LinkedText, TopicLink } from "../components/TopicLink";
import { atlasMapPath, filterTopics, topicPath } from "../data/catalog";

export function SectionPage() {
  const section = useOutletContext();
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const visibleTopics = filterTopics(section.topics, query);
  const noMatches = Boolean(query.trim()) && visibleTopics.length === 0;

  function updateQuery(value) {
    setParams(value ? { q: value } : {}, { replace: true });
  }

  return (
    <>
      <PageTitle title={section.title} />
      <section className="page-head">
        <p className="eyebrow"><span className="category-icon" aria-hidden="true">{section.symbol}</span> {section.title.toUpperCase()}</p>
        <h1>{section.heading}</h1>
        <p className="lede">{section.summary}</p>
      </section>
      <aside className="callout">
        <h2>{section.note.title}</h2>
        <p><LinkedText parts={section.note.body} /></p>
      </aside>
      <section className="directory" aria-labelledby="directory-title">
        <div className="section-title">
          <h2 id="directory-title">Темы раздела</h2>
          <div className="filter">
            <label htmlFor="filter">Поиск по разделу</label>
            <input id="filter" type="search" placeholder={`Например, ${section.topics[0].name}`} value={query} onChange={(event) => updateQuery(event.target.value)} />
          </div>
        </div>
        <p className="filter-status" role="status">{noMatches ? "По этому запросу ничего не найдено." : ""}</p>
        <div className="entries">
          {visibleTopics.map((topic) => (
            <article key={topic.id} className="entry">
              <h3>
                <Link className="entry-link" to={topicPath(section, topic)}>
                  <span className="entry-name">{topic.name}</span>
                  <span className="entry-action" aria-hidden="true">Подробнее</span>
                </Link>
              </h3>
              <div>
                <p>{topic.description}</p>
                <div className="related"><span>Связано с</span>{topic.related.map((name) => <TopicLink key={name} name={name} />)}</div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <div className="page-end">
        <Link className="button secondary" to={atlasMapPath}>К карте протоколов</Link>
        <Link className="button primary" to="/route">Путь запроса</Link>
      </div>
    </>
  );
}
