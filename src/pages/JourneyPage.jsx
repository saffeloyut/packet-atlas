import { useRef, useState } from "react";
import { Link } from "react-router";
import { PageTitle } from "../components/PageTitle";
import { TopicLink } from "../components/TopicLink";
import { atlasMapPath } from "../data/catalog";
import { stages } from "../data/journey";

export function JourneyPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = stages[activeIndex];
  const previousRef = useRef(null);
  const nextRef = useRef(null);

  function previousStep() {
    setActiveIndex(activeIndex - 1);
    if (activeIndex === 1) nextRef.current.focus();
  }

  function nextStep() {
    setActiveIndex(activeIndex + 1);
    if (activeIndex === stages.length - 2) previousRef.current.focus();
  }

  return (
    <>
      <PageTitle title="Путь веб-запроса" />
      <section className="page-head">
        <p className="eyebrow"><span className="indicator" /> СЦЕНАРИЙ</p>
        <h1>Путь веб-запроса</h1>
        <p className="lede">Открываем страницу по HTTPS. Для примера возьмём новое соединение через TCP и домен, адрес которого нужно найти.</p>
      </section>
      <section className="journey" aria-labelledby="journey-title">
        <div className="section-title"><h2 id="journey-title">От имени до страницы</h2></div>
        <ol className="stage-nav" aria-label="Этапы запроса">
          {stages.map((stage, index) => (
            <li key={stage.protocol}>
              <button
                type="button"
                aria-current={index === activeIndex ? "step" : undefined}
                aria-controls="active-stage"
                onClick={() => setActiveIndex(index)}
              >
                <span>{index + 1}</span> {stage.label}
              </button>
            </li>
          ))}
        </ol>
        <div className="route-diagram">
          <div className="route-track">
            <span>Браузер</span><span className="message">{current.protocol}</span><span>{current.recipient}</span>
          </div>
          <div className="step-controls">
            <button type="button" className="button secondary" ref={previousRef} disabled={activeIndex === 0} onClick={previousStep}>Назад</button>
            <span id="step-counter" role="status">{activeIndex + 1} / {stages.length}</span>
            <button type="button" className="button primary" ref={nextRef} disabled={activeIndex === stages.length - 1} onClick={nextStep}>Далее</button>
          </div>
        </div>
        <article className="active-stage" id="active-stage" aria-live="polite">
          <h3>{current.title}</h3>
          <p>{current.description}</p>
          <TopicLink name={current.protocol} />
        </article>
      </section>
      <aside className="callout route-note">
        <h2>А если браузер выбрал HTTP/3?</h2>
        <p>Поиск адреса по-прежнему может потребоваться. Вместо отдельных этапов TCP и TLS браузер устанавливает соединение <TopicLink name="QUIC" /> поверх <TopicLink name="UDP" />. QUIC включает согласование TLS 1.3, а запросы HTTP/3 передаются по его потокам.</p>
      </aside>
      <div className="page-end"><Link className="button secondary" to={atlasMapPath}>К карте протоколов</Link></div>
    </>
  );
}
