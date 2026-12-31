export default function UploadPanel({
  fileInputRef,
  isDragging,
  uploadState,
  error,
  rowWarning,
  validationNote,
  onDragOver,
  onDragLeave,
  onDrop,
  onBrowseClick,
  onFileInput,
}) {
  return (
    <article id="analysis" className="rounded-[24px] border border-slate-200/80 bg-white p-7 shadow-[0_8px_30px_rgba(15,23,42,0.04)]">
      <div className="mb-5 flex flex-col items-start justify-between gap-3 lg:flex-row lg:items-end">
        <div>
          <p className="mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#4D7C0F]">Analysis input</p>
          <h3 className="text-[clamp(1.25rem,1.5vw,1.7rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[#18181B]">Drop a CSV or browse for a network flow export</h3>
        </div>
        <p className="max-w-lg text-sm leading-6 text-slate-600">The file is checked for required features and row volume before prediction begins.</p>
      </div>

      <div
        className={`grid min-h-[200px] cursor-pointer place-items-center gap-4 rounded-[22px] border border-dashed px-8 py-8 text-center transition duration-200 ${isDragging ? 'border-[#84CC16] bg-[#C8F135]/20' : 'border-slate-300 bg-[#F8FAFC] hover:border-[#84CC16] hover:bg-[#F4FCE3]/70'}`}
        onClick={onBrowseClick}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        role="button"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            onBrowseClick();
          }
        }}
      >
        <div className="grid h-14 w-14 place-items-center rounded-[16px] border border-[#B5E024] bg-[#C8F135] text-[1.6rem] text-[#18181B] shadow-sm">
          <ion-icon name="cloud-upload-outline" />
        </div>
        <div>
          <p className="m-0 text-[1.02rem] font-semibold tracking-[-0.02em] text-[#18181B]">Drag and drop your CSV here</p>
          <p className="mt-1 text-sm text-slate-500">or click to browse local files</p>
        </div>
        <input ref={fileInputRef} className="hidden" id="file-input" name="file-input" type="file" accept=".csv" onChange={onFileInput} />
      </div>

      {uploadState.visible ? (
        <div className="mt-4 rounded-[18px] border border-slate-200/80 bg-[#F8FAFC] p-4" aria-live="polite">
          <div className="mb-3 flex items-center justify-between gap-4">
            <p className="m-0 text-sm font-medium text-[#18181B]">{uploadState.text}</p>
            <span className="text-sm text-slate-500">SOC upload queue</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-200">
            <div className="h-full rounded-full bg-gradient-to-r from-[#C8F135] to-[#60A5FA] transition-[width] duration-200" style={{ width: `${uploadState.progress}%` }} />
          </div>
        </div>
      ) : null}

      {validationNote ? (
        <div className="mt-4 rounded-[18px] border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-900">
          {validationNote}
        </div>
      ) : null}

      {rowWarning ? (
        <div className="mt-4 rounded-[18px] border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          {rowWarning}
        </div>
      ) : null}

      {error ? (
        <div className="mt-4 rounded-[18px] border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {error}
        </div>
      ) : (
        <p className="mt-4 text-sm text-slate-500">Supported input: CICIDS2017-style CSV with the 66 required flow features.</p>
      )}
    </article>
  );
}
