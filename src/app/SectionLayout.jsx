import { Link, Outlet, useParams } from "react-router";
import { atlasMapPath, sections, sectionPath } from "../data/catalog";
import { NotFoundPage } from "../pages/NotFoundPage";

export function SectionLayout() {
  const { sectionId, topicId } = useParams();
  const section = sections.find(({ id }) => id === sectionId);
  if (!section) return <NotFoundPage />;

  return (
    <>
      <nav className="breadcrumbs" aria-label="Путь по атласу">
        <Link to={atlasMapPath}>Карта протоколов</Link>
        <span aria-hidden="true">/</span>
        {topicId ? <Link to={sectionPath(section)}>{section.title}</Link> : <span aria-current="page">{section.title}</span>}
      </nav>
      <Outlet context={section} />
    </>
  );
}
