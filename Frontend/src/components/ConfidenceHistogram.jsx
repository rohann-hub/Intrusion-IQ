import { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';

const BIN_SIZE = 0.1;

function buildBins(values) {
  const bins = Array.from({ length: 10 }, (_, index) => ({
    label: `${(index * BIN_SIZE).toFixed(1)}-${((index + 1) * BIN_SIZE).toFixed(1)}`,
    count: 0,
  }));

  values.forEach((rawValue) => {
    const value = Number(rawValue);
    if (!Number.isFinite(value)) {
      return;
    }

    const normalized = Math.max(0, Math.min(value, 0.9999));
    const index = Math.floor(normalized / BIN_SIZE);
    bins[index].count += 1;
  });

  return bins;
}

export default function ConfidenceHistogram({ predictions }) {
  const confidenceValues = useMemo(
    () => (Array.isArray(predictions) ? predictions.map(entry => Number(entry?.confidence)) : []),
    [predictions],
  );

  const bins = useMemo(() => buildBins(confidenceValues), [confidenceValues]);
  const hasData = bins.some(bin => bin.count > 0);

  const option = useMemo(() => ({
    animationDuration: 600,
    grid: {
      left: 38,
      right: 18,
      top: 18,
      bottom: 30,
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      backgroundColor: 'rgba(255, 255, 255, 0.96)',
      borderColor: '#E2E8F0',
      textStyle: { color: '#18181B' },
      formatter: (items) => {
        const item = items[0];
        return `${item.axisValue}<br/>Flows: ${item.value}`;
      },
    },
    xAxis: {
      type: 'category',
      axisTick: { show: false },
      axisLine: { lineStyle: { color: '#CBD5E1' } },
      axisLabel: { color: '#64748B', fontSize: 11 },
      data: bins.map(bin => bin.label),
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      splitLine: { lineStyle: { color: '#E2E8F0' } },
      axisLabel: { color: '#64748B', fontSize: 11 },
    },
    series: [
      {
        type: 'bar',
        data: bins.map(bin => bin.count),
        barWidth: '72%',
        itemStyle: {
          color: '#60A5FA',
          borderRadius: [6, 6, 0, 0],
        },
        emphasis: {
          itemStyle: {
            color: '#A3E635',
          },
        },
      },
    ],
  }), [bins]);

  if (!hasData) {
    return <p className="text-sm text-slate-500">No confidence scores available yet.</p>;
  }

  return <ReactECharts option={option} className="h-[240px] w-full" notMerge lazyUpdate />;
}
