import { useLayoutEffect, useRef } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router";
import { sections, sectionPath, sourceUrl } from "../data/catalog";

export function SiteLayout() {
  const { hash, key, pathname } = useLocation();
  const mainRef = useRef(null);
  const previousPath = useRef(pathname);

  useLayoutEffect(() => {
    const changedPage = previousPath.current !== pathname;
    previousPath.current = pathname;

    const target = hash && document.getElementById(hash.slice(1));
    if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ behavior: changedPage ? "instant" : "auto" });
    } else if (changedPage) {
      window.scrollTo({ top: 0, behavior: "instant" });
      mainRef.current.focus({ preventScroll: true });
    }
  }, [hash, key, pathname]);

  function skipToContent(event) {
    event.preventDefault();
    mainRef.current.focus();
    mainRef.current.scrollIntoView();
  }

  return (
    <>
      <a className="skip" href="#main" onClick={skipToContent}>К содержанию</a>
      <header className="top">
        <div className="wrap header-inner">
          <Link className="brand" to="/">
            <span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span>
            Атлас пакетов
          </Link>
          <nav className="nav" aria-label="Основная навигация">
            <NavLink to="/" end>Обзор</NavLink>
            {sections.map((section) => (
              <NavLink key={section.id} to={sectionPath(section)}>{section.title}</NavLink>
            ))}
            <NavLink to="/route">Путь запроса</NavLink>
          </nav>
        </div>
      </header>
      <main className="wrap" id="main" tabIndex={-1} ref={mainRef}><Outlet /></main>
      <footer className="footer">
        <div className="wrap footer-inner">
          <span>Атлас пакетов · Учебный проект</span>
          <a href={sourceUrl}>Источник: Protocol Explorer</a>
        </div>
      </footer>
    </>
  );
}
