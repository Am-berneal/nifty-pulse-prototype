import { useState } from "react";
import { useNavigate } from "react-router-dom";

const DRIFT_CHART = (
  <g fill="none">
    <rect fill="#1e1641" height={32} rx={1.5} stroke="#5B8DEF" strokeWidth={1.2} width={8} x={20} y={120} />
    <rect fill="#122018" height={26} rx={1.5} stroke="#2bb67f" strokeWidth={1.2} width={8} x={52} y={108} />
    <rect fill="#1a123b" height={12} rx={1.5} stroke="#5B8DEF" strokeWidth={1.2} width={8} x={84} y={140} />
    <rect fill="#2bb67f" fillOpacity={0.15} height={28} rx={1.5} stroke="#2bb67f" strokeWidth={1.2} width={8} x={116} y={126} />
    <rect fill="#5B8DEF" fillOpacity={0.15} height={40} rx={1.5} stroke="#5B8DEF" strokeWidth={1.2} width={8} x={148} y={148} />
    <rect fill="#15241c" height={16} rx={1.5} stroke="#2bb67f" strokeWidth={1.2} width={8} x={180} y={136} />
    <rect fill="#241b4f" height={22} rx={1.5} stroke="#5B8DEF" strokeWidth={1.2} width={8} x={212} y={128} />
    <rect fill="#2bb67f" fillOpacity={0.25} height={28} rx={2} stroke="#2bb67f" strokeWidth={1.5} width={8} x={244} y={118} />
    <rect fill="#2bb67f" fillOpacity={0.35} height={34} rx={2} stroke="#2bb67f" strokeWidth={1.5} width={8} x={276} y={104} />
    <rect fill="#2bb67f" fillOpacity={0.5} height={38} rx={2} stroke="#2bb67f" strokeWidth={1.8} width={8} x={308} y={92} />
    <path d="M 0,140 Q 100,150 200,110 T 400,90 T 600,60 T 800,30" stroke="#5ddba0" strokeLinecap="round" strokeWidth={2} />
  </g>
);

/**
 * Standalone auth screen. Unlike the rest of the app this page has no
 * sidebar/header shell of its own (ported faithfully from sign-in.html,
 * which was a full-viewport page, not a page nested in the dashboard
 * chrome) — it brings its own background, header bar and footer.
 *
 * NOTE for integration: because the route tree currently wraps every
 * page in <Layout> (sidebar + header), this component's fixed/absolute
 * full-viewport wrapper is a visual workaround to cover that chrome
 * rather than a real bypass. The clean fix is to move the "sign-in"
 * route outside the <Route element={<Layout />}> block in App.tsx as
 * its own top-level <Route>. Flagged for the coordinator to do that;
 * this file renders correctly either way.
 */
export default function SignIn() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    window.setTimeout(() => navigate("/dashboard"), 650);
  }

  return (
    <div className="fixed inset-0 z-[100] bg-mesh-radial cyber-grid min-h-screen flex flex-col overflow-y-auto">
      <header className="w-full border-b border-white/5 px-4 sm:px-6 h-10 flex items-center justify-between text-[10px] font-mono-code uppercase tracking-wider text-slate-500 shrink-0">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 overflow-x-auto">
          <span className="flex items-center gap-1.5 text-[#2bb67f] shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2bb67f] pulse-dot-sm" />
            NIFTY PULSE
          </span>
          <span className="text-slate-700 shrink-0">|</span>
          <span className="shrink-0">NODE: BOM-HYPERION-04</span>
          <span className="text-slate-700 shrink-0 hidden sm:inline">|</span>
          <span className="shrink-0 hidden sm:inline">SECURE GATEWAY V4.2</span>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 shrink-0 pl-3">
          <span className="hidden sm:flex items-center gap-1">
            <span className="material-symbols-outlined text-xs">lock</span>TLS 1.3 / EAL6+
          </span>
          <span className="flex items-center gap-1.5 text-emerald-400/80">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot-sm" />
            SYNC: 8.8ms
          </span>
        </div>
      </header>

      <main className="relative flex-1 flex items-center justify-center px-4 py-10 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center opacity-[0.22] pointer-events-none select-none"
        >
          <svg className="drift-chart h-56" preserveAspectRatio="none" viewBox="0 0 800 220">
            {DRIFT_CHART}
            <g fill="none" transform="translate(400,0)">
              {DRIFT_CHART}
            </g>
          </svg>
        </div>

        <div className="card-entrance relative w-full max-w-[420px] bg-[#190e25]/95 border border-white/10 rounded-card p-6 sm:p-7 backdrop-blur-xl shadow-2xl">
          <div className="flex flex-col items-center gap-1.5 mb-5">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24">
                <path className="text-[#2bb67f]" d="M3 16l4-5 3 3 5-7 4 4" stroke="currentColor" />
                <path className="text-[#5B8DEF]" d="M14 11l4-4 3 3" stroke="currentColor" />
              </svg>
              <span className="font-bold tracking-tight text-base text-white">Nifty Pulse</span>
            </div>
            <span className="text-[9px] font-mono-code font-semibold px-2 py-0.5 rounded-full bg-[#241636] text-[#2bb67f] border border-[#2bb67f]/20 tracking-wider flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-[#2bb67f] pulse-dot-sm" />
              INTELLIGENCE V2.4
            </span>
          </div>

          <h1 className="text-center text-xl font-bold text-white tracking-tight">Welcome back</h1>
          <p className="text-center text-slate-400 text-xs leading-relaxed mt-1.5 mb-6 px-2">
            Sign in to resume your live confluence feed and algorithmic execution telemetry.
          </p>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <div className="flex items-center justify-between mb-1.5 px-0.5">
                <label className="text-[10px] font-mono-code uppercase tracking-wider text-slate-500" htmlFor="signInEmail">
                  Institutional ID / Email
                </label>
                <span className="text-[10px] font-mono-code uppercase tracking-wider text-slate-600">Auth-Key</span>
              </div>
              <div className="field-input flex items-center gap-2 bg-[#1d102a] border border-white/10 rounded-lg px-3.5 py-2.5">
                <span className="material-symbols-outlined text-slate-500 text-base">mail</span>
                <input
                  id="signInEmail"
                  className="w-full bg-transparent outline-none text-sm text-slate-200 placeholder:text-slate-600"
                  placeholder="trader@confluence.ai"
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5 px-0.5">
                <label className="text-[10px] font-mono-code uppercase tracking-wider text-slate-500" htmlFor="signInPw">
                  Clearing Password
                </label>
                <a className="text-[10px] font-mono-code uppercase tracking-wider text-[#2bb67f] hover:text-[#5ddba0] transition-colors cursor-pointer">
                  Forgot password?
                </a>
              </div>
              <div className="field-input flex items-center gap-2 bg-[#1d102a] border border-white/10 rounded-lg px-3.5 py-2.5">
                <span className="material-symbols-outlined text-slate-500 text-base">lock</span>
                <input
                  id="signInPw"
                  className="w-full bg-transparent outline-none text-sm text-slate-200 tracking-widest placeholder:text-slate-600"
                  placeholder="••••••••••••"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  aria-label="Toggle password visibility"
                  type="button"
                  className="text-slate-500 hover:text-slate-300 transition-colors"
                  onClick={() => setShowPassword((s) => !s)}
                >
                  <span className="material-symbols-outlined text-base">
                    {showPassword ? "visibility_off" : "visibility"}
                  </span>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-0.5">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="w-3.5 h-3.5 rounded accent-[#2bb67f]"
                  type="checkbox"
                />
                <span className="text-xs text-slate-400">Remember terminal session</span>
              </label>
              <span className="text-[10px] font-mono-code text-slate-700">ID39519</span>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="signin-btn w-full mt-1 py-3 rounded-lg bg-gradient-to-b from-[#5ddba0] to-[#2bb67f] text-[#002115] font-bold text-sm flex items-center justify-center gap-1.5 transition-transform disabled:opacity-75"
            >
              {submitting ? (
                <>
                  <span className="material-symbols-outlined text-base animate-spin">progress_activity</span>
                  Authenticating...
                </>
              ) : (
                <>
                  Sign In to Terminal
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </>
              )}
            </button>
          </form>

          <div className="flex items-center gap-3 my-5">
            <div className="h-px flex-1 bg-white/10" />
            <span className="text-[9px] font-mono-code uppercase tracking-wider text-slate-600 whitespace-nowrap">
              Or clear through federated node
            </span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#1d102a] border border-white/10 hover:bg-[#241636] transition-colors text-xs font-medium text-slate-300"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              Google SSO
            </button>
            <button
              type="button"
              className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#1d102a] border border-white/10 hover:bg-[#241636] transition-colors text-xs font-medium text-slate-300"
            >
              <svg className="w-3.5 h-3.5 text-slate-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M16.365 1.43c0 1.14-.47 2.23-1.23 3.03-.86.9-2.1 1.58-3.17 1.48-.13-1.1.47-2.27 1.2-2.99.85-.83 2.28-1.49 3.2-1.52zm3.33 6.9c-1.34.08-2.14.78-2.9.78-.8 0-1.65-.73-2.72-.71-1.4.02-2.69.82-3.42 2.08-1.46 2.53-.38 6.3 1.05 8.36.7 1.02 1.53 2.17 2.63 2.13 1.05-.04 1.45-.68 2.72-.68 1.26 0 1.62.68 2.73.66 1.13-.02 1.84-1.03 2.53-2.06.8-1.17 1.12-2.3 1.14-2.36-.02-.01-2.18-.84-2.2-3.32-.02-2.08 1.7-3.07 1.78-3.12-.97-1.43-2.48-1.59-3.01-1.62-.01-.02-.02-.02-.03-.02z" />
              </svg>
              Apple ID
            </button>
          </div>

          <p className="text-center text-xs text-slate-400 mt-5">
            New to Nifty Pulse?{" "}
            <a
              className="text-[#2bb67f] hover:text-[#5ddba0] font-medium transition-colors cursor-pointer"
              onClick={() => navigate("/dashboard")}
            >
              Request Terminal Seat
            </a>
          </p>
          <p className="text-center text-[9px] font-mono-code uppercase tracking-wider text-slate-700 mt-2 leading-relaxed">
            SEBI RA Registration Pending · Model Methodology V2.4 · Institutional
          </p>
        </div>
      </main>

      <div className="relative z-10 flex flex-wrap items-center justify-center gap-2.5 pb-5 px-4">
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1d102a] border border-white/10 text-[10px] font-mono-code uppercase tracking-wider text-slate-400">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2bb67f] pulse-dot-sm" />
          NSE Direct Feed · 4.2ms
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1d102a] border border-white/10 text-[10px] font-mono-code uppercase tracking-wider text-slate-400">
          <span className="material-symbols-outlined text-xs text-emerald-400">verified_user</span>
          FIPS 140-3 Level 4 Secured
        </div>
      </div>

      <footer className="w-full border-t border-white/5 px-4 sm:px-6 h-9 flex items-center justify-between text-[9px] font-mono-code uppercase tracking-wider text-slate-600 shrink-0">
        <span className="truncate">Institutional Quantitative Clearing Interface &nbsp;·&nbsp; © 2026 Nifty Pulse Capital Ltd</span>
        <span className="hidden sm:flex items-center gap-1.5 text-slate-500 shrink-0 pl-3">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot-sm" />
          Nifty 500 Predictive Engine Cluster Active
        </span>
      </footer>
    </div>
  );
}
