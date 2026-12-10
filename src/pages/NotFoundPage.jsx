import { Link } from "react-router";
import { PageTitle } from "../components/PageTitle";
import { atlasMapPath } from "../data/catalog";

export function NotFoundPage() {
  return (
    <>
      <PageTitle title="Страница не найдена" />
      <section className="page-head">
        <h1>Страница не найдена</h1>
        <p className="lede">Проверьте адрес или выберите раздел на карте протоколов.</p>
        <div className="page-end"><Link className="button primary" to={atlasMapPath}>К карте протоколов</Link></div>
      </section>
    </>
  );
}
