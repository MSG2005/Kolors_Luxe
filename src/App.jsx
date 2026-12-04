import React, {
  Suspense,
  lazy,
  useEffect,
  useLayoutEffect,
  useState,
} from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { routes, redirects } from "@/config/routes";
import titles from "./pageMeta.json";
import descriptions from "./pageDescriptions.json";
import { applyPageStyles } from "@/components/pageStyles";
import WhatsApp from "@/components/WhatsApp";
import Analytics from "@/components/Analytics";
const Feedback = lazy(() => import("@/components/Feedback"));
function RouteFeedback() {
  const { pathname } = useLocation();
  return pathname.endsWith("/book") ? (
    <Suspense fallback={null}>
      <Feedback />
    </Suspense>
  ) : null;
}
function PageBoundary({ page, children }) {
  const location = useLocation();
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  useLayoutEffect(() => {
    const path = location.pathname.replace(/\/$/, "") || "/";
    document.documentElement.dataset.heroOverlay = String(
      path === "/" || path === "/kolors-hair-care",
    );
  }, [location.pathname]);
  useLayoutEffect(() => {
    let active = true;
    setReady(false);
    setError("");
    applyPageStyles(page)
      .then(() => {
        if (active) setReady(true);
      })
      .catch(() => {
        if (active)
          setError(
            "The page styles could not load. Please refresh to try again.",
          );
      });
    return () => {
      active = false;
    };
  }, [page]);
  useEffect(() => {
    document.title = titles[page] || "Kolors Luxe";
    document.documentElement.dataset.page = page;
    for (const [name, value] of [
      [
        "description",
        descriptions[page] ||
          "Explore Kolors Luxe treatments and care for international patients.",
      ],
    ]) {
      let tag = document.querySelector(`meta[name="${name}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.name = name;
        document.head.append(tag);
      }
      tag.content = value;
    }
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.append(canonical);
    }
    canonical.href = "https://kolorsluxe.com" + location.pathname;
  }, [page, location.pathname]);
  useEffect(() => {
    if (!ready) return;
    requestAnimationFrame(() => {
      const id = location.hash
        ? decodeURIComponent(location.hash.slice(1))
        : null;
      if (id) document.getElementById(id)?.scrollIntoView();
      else scrollTo(0, 0);
    });
  }, [ready, location.pathname, location.hash]);
  if (error)
    return (
      <main className="load-error">
        <p role="alert">{error}</p>
        <button onClick={() => window.location.reload()}>Refresh page</button>
      </main>
    );
  return ready ? (
    <div id="main-content" tabIndex={-1}>
      {children}
    </div>
  ) : (
    <div className="page-loading" role="status">
      Loading Kolors Luxe…
    </div>
  );
}
function Navigation() {
  const navigate = useNavigate();
  useEffect(() => {
    const click = (e) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      )
        return;
      const a = e.target.closest("a");
      if (!a || a.hasAttribute("download") || a.target === "_blank") return;
      const url = new URL(a.href, location.href);
      if (
        url.origin !== location.origin ||
        !/^https?:$/.test(url.protocol) ||
        /\.[a-z0-9]+$/i.test(url.pathname)
      )
        return;
      e.preventDefault();
      navigate(url.pathname + url.search + url.hash);
    };
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, [navigate]);
  return null;
}
function NotFound() {
  return (
    <PageBoundary page="home">
      <main className="load-error">
        <h1>Page not found</h1>
        <a href="/">Return to Home</a>
      </main>
    </PageBoundary>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <Navigation />
      <Analytics />
      <RouteFeedback />
      <Suspense
        fallback={
          <div className="page-loading" role="status">
            Loading Kolors Luxe…
          </div>
        }
      >
        <Routes>
          {routes.map(({ path, page, Component }) => (
            <Route
              key={path}
              path={path}
              element={
                <PageBoundary page={page}>
                  <Component />
                </PageBoundary>
              }
            />
          ))}
          {redirects.map(({ from, to }) => (
            <Route
              key={from}
              path={from}
              element={<Navigate to={to} replace />}
            />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <WhatsApp />
    </BrowserRouter>
  );
}
