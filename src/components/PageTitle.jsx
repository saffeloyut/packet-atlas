import { useEffect } from "react";

export function PageTitle({ title }) {
  useEffect(() => {
    document.title = title ? `${title} — Атлас пакетов` : "Атлас пакетов";
  }, [title]);
  return null;
}
