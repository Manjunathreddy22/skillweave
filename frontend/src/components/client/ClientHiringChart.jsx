import { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { useTheme } from '../../context/ThemeContext';

function CustomTooltip({ active, payload, label, mode }) {
  if (!active || !payload?.length) return null;
  const val = payload[0].value;
  return (
    <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 shadow-lg">
      <div className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">{label} 2026</div>
      <div className="text-sm font-mono font-bold text-slate-900 dark:text-slate-50">
        {mode === 'spend' ? `$${val.toLocaleString()}` : `${val} applicants`}
      </div>
    </div>
  );
}

export default function ClientHiringChart({ data = [] }) {
  const [mode, setMode] = useState('applicants');
  const { isDark } = useTheme();

  const gridColor = isDark ? '#334155' : '#e2e8f0';
  const tickColor = isDark ? '#94a3b8' : '#64748b';
  const strokeColor = isDark ? '#38bdf8' : '#2563eb';
  const dotStroke = isDark ? '#020617' : '#ffffff';

  return (
    <div className="card-surface rounded-2xl p-5 sm:p-6 flex flex-col h-full">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h3 className="text-base font-display font-bold text-slate-900 dark:text-slate-50">
            {mode === 'applicants' ? 'Applicant Pipeline Trend' : 'Project Spend Overview'}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Last 6 months · Hiring activity
          </p>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
          {[
            { id: 'applicants', label: 'Applicants' },
            { id: 'spend', label: 'Spend' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                mode === tab.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 min-h-[240px] w-full">
        <ResponsiveContainer width="100%" height={240}>
          {mode === 'applicants' ? (
            <AreaChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
              <defs>
                <linearGradient id="clientAppGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={strokeColor} stopOpacity={isDark ? 0.3 : 0.2} />
                  <stop offset="100%" stopColor={strokeColor} stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: tickColor, fontSize: 12 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: tickColor, fontSize: 11 }}
                allowDecimals={false}
              />
              <Tooltip content={<CustomTooltip mode={mode} />} />
              <Area
                type="monotone"
                dataKey="applicants"
                stroke={strokeColor}
                strokeWidth={2.5}
                fill="url(#clientAppGrad)"
                activeDot={{ r: 5, fill: strokeColor, stroke: dotStroke, strokeWidth: 2 }}
              />
            </AreaChart>
          ) : (
            <BarChart data={data} margin={{ top: 8, right: 8, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: tickColor, fontSize: 12 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: tickColor, fontSize: 11 }}
                tickFormatter={(v) => `$${v}`}
              />
              <Tooltip
                content={<CustomTooltip mode={mode} />}
                cursor={{ fill: isDark ? 'rgba(56,189,248,0.08)' : 'rgba(37,99,235,0.06)' }}
              />
              <Bar dataKey="spend" fill={strokeColor} radius={[8, 8, 0, 0]} maxBarSize={36} />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
}
