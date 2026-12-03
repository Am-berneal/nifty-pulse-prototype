import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import { ToastProvider } from "./components/Toast";
import Dashboard from "./pages/Dashboard";
import ExecutionRoadmap from "./pages/ExecutionRoadmap";
import HelpSupport from "./pages/HelpSupport";
import ModelMethodology from "./pages/ModelMethodology";
import NseFeedTerms from "./pages/NseFeedTerms";
import Profile from "./pages/Profile";
import RiskDisclosures from "./pages/RiskDisclosures";
import Screener from "./pages/Screener";
import Settings from "./pages/Settings";
import SignIn from "./pages/SignIn";
import Status from "./pages/Status";
import StockDetail from "./pages/StockDetail";
import StubPage from "./pages/StubPage";
import Subscription from "./pages/Subscription";
import Watchlist from "./pages/Watchlist";
import { ROUTES } from "./routes";

const PAGES: Record<string, React.ComponentType> = {
  dashboard: Dashboard,
  "execution-roadmap": ExecutionRoadmap,
  screener: Screener,
  watchlist: Watchlist,
  "stock-detail": StockDetail,
  "model-methodology": ModelMethodology,
  "nse-feed-terms": NseFeedTerms,
  "risk-disclosures": RiskDisclosures,
  status: Status,
  settings: Settings,
  profile: Profile,
  subscription: Subscription,
  "help-support": HelpSupport,
};

export default function App() {
  return (
    <ToastProvider>
      <Routes>
        {/* Sign-in has no sidebar/header in the original design — it's a
            standalone full-viewport auth screen, so it sits outside the
            Layout-wrapped route tree rather than under the app chrome. */}
        <Route path="sign-in" element={<SignIn />} />
        <Route element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          {ROUTES.filter((route) => route.path !== "sign-in").map((route) => {
            const Page = PAGES[route.path] ?? (() => <StubPage title={route.title} />);
            return <Route key={route.path} path={route.path} element={<Page />} />;
          })}
        </Route>
      </Routes>
    </ToastProvider>
  );
}
