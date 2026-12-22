import { createRoot } from "react-dom/client";
import "katex/dist/katex.min.css";
import "highlight.js/styles/github-dark-dimmed.css";
import "./index.css";
import { getPageByPath, getPageBySlug, RESEARCH_PAGES } from "./data/pages";
import { ProjectWorkspace } from "./components/ProjectWorkspace";

const dataPath = document.body.dataset.projectPath ?? "";
const dataSlug = document.body.dataset.projectSlug ?? "";

const activePage =
  (dataPath ? getPageByPath(dataPath) : undefined) ??
  (dataSlug ? getPageBySlug(dataSlug) : undefined) ??
  getPageByPath(window.location.pathname) ??
  RESEARCH_PAGES[0];

createRoot(document.getElementById("root")!).render(
  <ProjectWorkspace page={activePage} />
);
