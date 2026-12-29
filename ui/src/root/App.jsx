import { lazy, Suspense, useEffect, useState } from "react";
import Gallery from "../pages/Gallery.jsx";
import Login from "../pages/Login.jsx";
import Profile from "../pages/Profile.jsx";
import LiveTrailScrap from "../apps/livetrail-scrap/LiveTrailScrap.jsx";

const StoryShelf = lazy(() => import("../apps/story-shelf/StoryShelf.jsx"));

const Recipes = lazy(() => import("../apps/recipes/Recipes.jsx"));

const RustLearningPath = lazy(() => import("../apps/rust-learning-path/RustLearningPath.jsx"));
const ThreeLearningPath = lazy(() => import("../apps/threejs-learning-path/ThreeLearningPath.jsx"));

const LittleNotes = lazy(() => import("../apps/little-notes/LittleNotes.jsx"));
const Artifacts = lazy(() => import("../pages/Artifacts.jsx"));
const DbDashboard = lazy(() => import("../apps/db-dashboard/DbDashboard.jsx"));
const Hockey = lazy(() => import("../apps/hockey/Hockey.jsx"));
const Lithotheque = lazy(() => import("../apps/lithotheque/Lithotheque.jsx"));
const KnobConservatory = lazy(() => import("../apps/knob-conservatory/KnobConservatory.jsx"));
const GarminStats = lazy(() => import("../apps/garmin-stats/GarminStats.jsx"));
const ChessLessons = lazy(() => import("../apps/chess-lessons/ChessLessons.jsx"));
const MusicLibrary = lazy(() => import("../apps/music-library/MusicLibrary.jsx"));
const MusicEditor = lazy(() => import("../apps/music-library/MusicEditor.jsx"));
const InstrumentBrowser = lazy(() => import("../apps/music-library/InstrumentBrowser.jsx"));

export default function App() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  function navigate(nextPath) {
    window.history.pushState({}, "", nextPath);
    setPath(nextPath);
    window.scrollTo(0, 0);
  }

  if (path === "/login") {
    return <Login />;
  }

  if (path === "/profile") {
    return <Profile />;
  }

  if (path === "/artifacts" || path.startsWith("/artifacts/")) {
    return <Suspense fallback={<div className="gallery-page">Opening the archive…</div>}><Artifacts path={path} /></Suspense>;
  }

  if (path === "/apps/story-shelf") {
    return <Suspense fallback={<div>Opening the story room...</div>}><StoryShelf onHome={() => navigate("/")} /></Suspense>;
  }

  if (path.startsWith("/apps/livetrail-scrap")) {
    return <LiveTrailScrap onHome={() => navigate("/")} />;
  }

  if (path.startsWith("/apps/threejs-learning-path")) {
    return <Suspense fallback={<div style={{ minHeight: "100vh", background: "#10131a", color: "#bca3f5", display: "grid", placeItems: "center" }}>Opening your 3D studio…</div>}><ThreeLearningPath onHome={() => navigate("/")} /></Suspense>;
  }

  if (path.startsWith("/apps/little-notes")) {
    return <Suspense fallback={<div>Opening little notes...</div>}><LittleNotes onHome={() => navigate("/")} /></Suspense>;
  }


  if (path.startsWith("/apps/db-dashboard")) {
    return <Suspense fallback={<div style={{ minHeight: "100vh", background: "#0b0f17", color: "#8d9ab3", display: "grid", placeItems: "center" }}>Opening the dashboard…</div>}><DbDashboard onHome={() => navigate("/")} /></Suspense>;
  }

  if (path.startsWith("/apps/lithotheque")) {
    return <Suspense fallback={<div style={{ minHeight: "100vh", background: "#14171b", color: "#e8e4dd", display: "grid", placeItems: "center" }}>Opening the bench…</div>}><Lithotheque onHome={() => navigate("/")} /></Suspense>;
  }

  if (path === "/apps/hockey" || path.startsWith("/apps/hockey/")) {
    return <Suspense fallback={<div>Opening Hockey Lab...</div>}><Hockey path={path} onNavigate={navigate} onHome={() => navigate("/")} /></Suspense>;
  }

  if (path.startsWith("/apps/recipes")) {
    return <Suspense fallback={<div className="recipes-app">Opening the kitchen…</div>}><Recipes onHome={() => navigate("/")} /></Suspense>;
  }

  if (path.startsWith("/apps/knob-conservatory")) {
    return <Suspense fallback={<div style={{ minHeight: "100vh", background: "#17140f", color: "#f5c96b", display: "grid", placeItems: "center" }}>Warming up the oscillators…</div>}><KnobConservatory onHome={() => navigate("/")} /></Suspense>;
  }

  if (path.startsWith("/apps/chess-lessons")) {
    return <Suspense fallback={<div style={{ minHeight: "100vh", background: "#f7f4ea", color: "#2f4a34", display: "grid", placeItems: "center" }}>Setting up the board…</div>}><ChessLessons path={path} onHome={() => navigate("/")} onNavigate={navigate} /></Suspense>;
  }

  if (path.startsWith("/apps/garmin-stats")) {
    return <Suspense fallback={<div style={{ minHeight: "100vh", background: "#0b0e17", color: "#8b93a7", display: "grid", placeItems: "center" }}>Lacing up…</div>}><GarminStats onHome={() => navigate("/")} /></Suspense>;
  }

  if (path.startsWith("/apps/music-library/sounds")) {
    return <Suspense fallback={<div style={{ minHeight: "100vh", background: "#0d1017", color: "#d8b96a", display: "grid", placeItems: "center" }}>Tuning the instruments…</div>}><InstrumentBrowser onHome={() => navigate("/apps/music-library")} /></Suspense>;
  }

  if (path.startsWith("/apps/music-library/edit/")) {
    const trackId = decodeURIComponent(path.split("/")[4] ?? "");
    return <Suspense fallback={<div style={{ minHeight: "100vh", background: "#0d1017", color: "#d8b96a", display: "grid", placeItems: "center" }}>Opening the editor…</div>}><MusicEditor key={trackId} trackId={trackId} onNavigate={navigate} /></Suspense>;
  }

  if (path.startsWith("/apps/music-library")) {
    return <Suspense fallback={<div style={{ minHeight: "100vh", background: "#0d1017", color: "#d8b96a", display: "grid", placeItems: "center" }}>Tuning the instruments…</div>}><MusicLibrary onHome={() => navigate("/")} onNavigate={navigate} /></Suspense>;
  }

  if (path.startsWith("/apps/rust-learning-path")) {
    return <Suspense fallback={<div>Opening Rust workshop…</div>}><RustLearningPath onHome={() => navigate("/")} /></Suspense>;
  }

  return <Gallery onOpenApp={(slug) => navigate(`/apps/${slug}`)} />;
}
