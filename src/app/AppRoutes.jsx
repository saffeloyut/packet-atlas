import { Navigate, Route, Routes } from "react-router";
import { SiteLayout } from "./SiteLayout";
import { SectionLayout } from "./SectionLayout";
import { atlasMapPath } from "../data/catalog";
import { HomePage } from "../pages/HomePage";
import { JourneyPage } from "../pages/JourneyPage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { SectionPage } from "../pages/SectionPage";
import { TopicPage } from "../pages/TopicPage";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="atlas">
          <Route index element={<Navigate to={atlasMapPath} replace />} />
          <Route path=":sectionId" element={<SectionLayout />}>
            <Route index element={<SectionPage />} />
            <Route path=":topicId" element={<TopicPage />} />
          </Route>
        </Route>
        <Route path="route" element={<JourneyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
