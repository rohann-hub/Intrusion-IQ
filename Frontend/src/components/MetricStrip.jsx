import { formatPercent } from '../lib/format';

const metricCards = [
  { key: 'accuracy', label: 'Accuracy' },
  { key: 'f1_score', label: 'F1 score' },
  { key: 'recall', label: 'Recall' },
  { key: 'false_positive_rate', label: 'False positive rate' },
];

export default function MetricStrip({ metrics }) {
  return (
    <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4" aria-label="Model metrics">
      {metricCards.map((card) => (
        <article key={card.key} className="rounded-[20px] border border-slate-200/80 bg-white px-4 py-4 shadow-[0_8px_30px_rgba(15,23,42,0.04)]">
          <p className="text-[0.68rem] uppercase tracking-[0.18em] text-slate-500">{card.label}</p>
          <h3 className="mt-2 font-mono text-[1.25rem] font-semibold tracking-[-0.03em] text-[#18181B]">{formatPercent(metrics[card.key])}</h3>
        </article>
      ))}
    </section>
  );
}
