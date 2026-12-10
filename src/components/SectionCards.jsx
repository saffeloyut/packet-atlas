import { Link } from "react-router";
import { sections, sectionPath } from "../data/catalog";

export function SectionCards() {
  return (
    <div className="categories">
      {sections.map((section) => (
        <Link key={section.id} className="category" to={sectionPath(section)}>
          <span className="category-icon" aria-hidden="true">{section.symbol}</span>
          <h3>{section.title}</h3>
          <p>{section.heading}</p>
        </Link>
      ))}
    </div>
  );
}
