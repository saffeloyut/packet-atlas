import { Fragment } from "react";
import { Link } from "react-router";
import { PageTitle } from "../components/PageTitle";
import { SectionCards } from "../components/SectionCards";
import { TopicLink } from "../components/TopicLink";
import { Topology } from "../components/Topology";
import { atlasMapId, atlasMapPath } from "../data/catalog";

const examples = [
  {
    title: "Открыть сайт",
    topics: ["DNS", "TCP", "TLS/SSL", "HTTP"],
    description: "Классический путь HTTPS через TCP.",
  },
  {
    title: "Отправить письмо",
    topics: ["SMTP", "DNS", "SMTP", "IMAP"],
    description: "DNS помогает найти сервер, IMAP открывает доставленный ящик.",
  },
];

export function HomePage() {
  return (
    <>
      <PageTitle title="Как устроен интернет" />
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span /> СЕТЕВЫЕ ПРОТОКОЛЫ</p>
          <h1>Как устроен<br /><em>интернет</em></h1>
          <p className="lede">От подключения к Wi-Fi до загрузки страницы. Как устройства находят друг друга, передают данные и защищают обмен.</p>
          <div className="hero-actions">
            <Link className="button primary" to="/route">Проследить запрос</Link>
            <Link className="button secondary" to={atlasMapPath}>К разделам</Link>
          </div>
        </div>
        <Topology />
      </section>
      <section className="atlas" aria-labelledby={atlasMapId}>
        <div className="section-title"><h2 id={atlasMapId} tabIndex={-1}>Карта протоколов</h2><p>Разделы по задачам сети</p></div>
        <SectionCards />
      </section>
      <section className="connections" aria-labelledby="connections-title">
        <div><h2 id="connections-title">Как связаны протоколы</h2><p>Нижние уровни доставляют данные, верхние придают им смысл.</p></div>
        <div className="connections-grid">
          {examples.map(({ title, topics, description }) => (
            <div key={title}>
              <h3>{title}</h3>
              <div className="link-chain">
                {topics.map((name, index) => (
                  <Fragment key={`${name}-${index}`}>
                    {index > 0 && <span aria-hidden="true">→</span>}<TopicLink name={name} />
                  </Fragment>
                ))}
              </div>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
