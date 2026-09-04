/*
 * Tectonic Editorial reminder: keep the shell calm, asymmetric, and precise.
 * Navigation should feel like a project-sheet index, not a generic SaaS header.
 */
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import { AboutPage, ApproachPage, ContactPage, FAQPage, FounderPage, GalleryPage, ProcurementPage, ServicesPage, TeamPage, WorkPage } from "./pages/InnerPages";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={AboutPage} />
      <Route path="/founder" component={FounderPage} />
      <Route path="/services" component={ServicesPage} />
      <Route path="/approach" component={ApproachPage} />
      <Route path="/work" component={WorkPage} />
      <Route path="/gallery" component={GalleryPage} />
      <Route path="/procurement" component={ProcurementPage} />
      <Route path="/team" component={TeamPage} />
      <Route path="/faq" component={FAQPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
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
