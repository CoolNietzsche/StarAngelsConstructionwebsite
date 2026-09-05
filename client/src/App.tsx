/*
 * Tectonic Editorial reminder: keep the shell calm, asymmetric, and precise.
 * Navigation should feel like a project-sheet index, not a generic SaaS header.
 */
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { lazy, Suspense } from "react";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";

// Route-level code-splitting: Home and the inner-page bundle (InnerPages.tsx
// exports all ten secondary pages from one module, so Rollup gives it a
// single shared chunk) load only when a visit actually needs them, instead
// of every route shipping the whole site's JS up front.
const Home = lazy(() => import("./pages/Home"));
const AboutPage = lazy(() => import("./pages/InnerPages").then((m) => ({ default: m.AboutPage })));
const FounderPage = lazy(() => import("./pages/InnerPages").then((m) => ({ default: m.FounderPage })));
const ServicesPage = lazy(() => import("./pages/InnerPages").then((m) => ({ default: m.ServicesPage })));
const ApproachPage = lazy(() => import("./pages/InnerPages").then((m) => ({ default: m.ApproachPage })));
const WorkPage = lazy(() => import("./pages/InnerPages").then((m) => ({ default: m.WorkPage })));
const ProjectCaseStudyPage = lazy(() => import("./pages/ProjectCaseStudy").then((m) => ({ default: m.ProjectCaseStudyPage })));
const GalleryPage = lazy(() => import("./pages/InnerPages").then((m) => ({ default: m.GalleryPage })));
const ProcurementPage = lazy(() => import("./pages/InnerPages").then((m) => ({ default: m.ProcurementPage })));
const TeamPage = lazy(() => import("./pages/InnerPages").then((m) => ({ default: m.TeamPage })));
const FAQPage = lazy(() => import("./pages/InnerPages").then((m) => ({ default: m.FAQPage })));
const ContactPage = lazy(() => import("./pages/InnerPages").then((m) => ({ default: m.ContactPage })));

function Router() {
  return (
    <Suspense fallback={null}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={AboutPage} />
        <Route path="/founder" component={FounderPage} />
        <Route path="/services" component={ServicesPage} />
        <Route path="/approach" component={ApproachPage} />
        <Route path="/work" component={WorkPage} />
        <Route path="/work/:slug" component={ProjectCaseStudyPage} />
        <Route path="/gallery" component={GalleryPage} />
        <Route path="/procurement" component={ProcurementPage} />
        <Route path="/team" component={TeamPage} />
        <Route path="/faq" component={FAQPage} />
        <Route path="/contact" component={ContactPage} />
        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
