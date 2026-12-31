import { useEffect } from 'react';
import Header from './components/Header';
import SignalRail from './components/SignalRail';
import WorkflowSteps from './components/WorkflowSteps';
import UploadPanel from './components/UploadPanel';
import ResultsPanel from './components/ResultsPanel';
import { useMetrics } from './hooks/useMetrics';
import { useUpload } from './hooks/useUpload';
import { useHealth } from './hooks/useHealth';
import { NAV_ITEMS } from './constants';

function isHealthHash(hash) {
  return hash === '#health';
}

export default function App() {
  const { metrics, apiStatus } = useMetrics();
  const {
    fileInputRef,
    isDragging,
    uploadState,
    error,
    results,
    isProcessing,
    rowWarning,
    validationNote,
    lastAnalyzedAt,
    handlers,
  } = useUpload();

  const {
    health,
    healthStatus,
    isLoading: isHealthLoading,
    refreshHealth,
  } = useHealth();

  useEffect(() => {
    function onHashChange() {
      if (isHealthHash(window.location.hash)) {
        void refreshHealth();
      }
    }

    void refreshHealth();
    window.addEventListener('hashchange', onHashChange);

    return () => {
      window.removeEventListener('hashchange', onHashChange);
    };
  }, [refreshHealth]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F4F5F7] text-[#18181B]">
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_12%_6%,rgba(190,242,100,0.18),transparent_28%),radial-gradient(circle_at_88%_14%,rgba(147,197,253,0.28),transparent_30%),linear-gradient(180deg,#F6F7F9_0%,#F2F4F7_100%)]" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1520px] flex-col gap-6 p-4 md:p-6 xl:p-6">
        <header className="rounded-[24px] border border-slate-200/80 bg-white px-6 py-4 shadow-[0_8px_30px_rgba(15,23,42,0.04)]">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-[14px] bg-[#1C1E21] text-xl text-[#C8F135] shadow-sm">
                <ion-icon name="shield-checkmark" />
              </div>
              <div>
                <p className="mb-0.5 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-slate-500">IntrusionIQ</p>
                <h1 className="text-[0.98rem] font-semibold tracking-[-0.03em] text-[#18181B]">Threat console for CSV network-flow analysis</h1>
              </div>
            </div>

            <nav className="flex flex-wrap items-center gap-1.5 rounded-full border border-slate-200/80 bg-[#F4F5F7] p-1" aria-label="Primary">
              {NAV_ITEMS.map(([label, href], index) => (
                <a
                  key={label}
                  href={href}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition duration-200 ${index === 0 ? 'bg-[#1C1E21] text-white shadow-sm' : 'text-slate-600 hover:bg-white hover:text-[#18181B]'}`}
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>
        </header>

        <main className="grid gap-6">
          <Header />

          <section id="workflow" className="grid gap-6 xl:grid-cols-[minmax(0,1.25fr)_minmax(300px,0.75fr)]">
            <div className="grid gap-6">
              <WorkflowSteps />
              <UploadPanel
                fileInputRef={fileInputRef}
                isDragging={isDragging}
                uploadState={uploadState}
                error={error}
                rowWarning={rowWarning}
                validationNote={validationNote}
                {...handlers}
              />
            </div>

            <SignalRail
              metrics={metrics}
              apiStatus={apiStatus}
              health={health}
              healthStatus={healthStatus}
              isHealthLoading={isHealthLoading}
            />
          </section>

          <ResultsPanel results={results} isProcessing={isProcessing} lastAnalyzedAt={lastAnalyzedAt} />

          <footer className="px-1 pb-3 text-sm text-slate-500">
            IntrusionIQ | local SOC dashboard for CSV-based network intrusion analysis.
          </footer>
        </main>
      </div>
    </div>
  );
}
