export type AppRoute = {
  path: string;
  title: string;
  icon: string;
  /** Shown in the sidebar's primary nav rail. */
  inSidebar?: boolean;
};

// Single source of truth for every page in the app — used by the router,
// the sidebar, and the command palette, so they can never drift out of sync.
export const ROUTES: AppRoute[] = [
  { path: "dashboard", title: "Dashboard", icon: "dashboard", inSidebar: true },
  { path: "screener", title: "Screener", icon: "filter_alt", inSidebar: true },
  { path: "watchlist", title: "Watchlist", icon: "bookmark_manager", inSidebar: true },
  { path: "stock-detail", title: "Stock Detail", icon: "query_stats" },
  { path: "status", title: "System Status", icon: "monitor_heart" },
  { path: "settings", title: "Settings", icon: "tune", inSidebar: true },
  { path: "profile", title: "Profile", icon: "person" },
  { path: "subscription", title: "Subscription", icon: "workspace_premium" },
  { path: "help-support", title: "Help & Support", icon: "help" },
  { path: "model-methodology", title: "Model Methodology", icon: "functions" },
  { path: "nse-feed-terms", title: "NSE Feed Terms", icon: "gavel" },
  { path: "risk-disclosures", title: "Risk Disclosures", icon: "warning" },
  { path: "sign-in", title: "Sign In", icon: "login" },
  { path: "execution-roadmap", title: "Execution Roadmap", icon: "flag", inSidebar: true },
];
