'use client'

import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine,
} from 'recharts'
import { timeSeriesData } from '@/lib/mock-data'

export function TimeSeriesChart() {
  return (
    <div className="bg-brand-card rounded-xl border border-brand shadow-sm">
      <div className="p-5 border-b border-brand">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-brand">Tendencias Ambientales</h2>
            <p className="text-sm text-brand-muted mt-0.5">Humedad y temperatura - últimos 7 días</p>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--brand-accent)' }} />
              <span className="text-brand-muted">Humedad (%)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--brand-yellow-dark)' }} />
              <span className="text-brand-muted">Temperatura (°C)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-8 h-0.5" style={{ backgroundColor: 'var(--brand-danger)', opacity: 0.5 }} />
              <span className="text-brand-muted">Umbral crítico</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-5">
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={timeSeriesData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--brand-border)" />
              <XAxis
                dataKey="date"
                tick={{ fill: 'var(--brand-text-muted)', fontSize: 12 }}
                tickLine={{ stroke: 'var(--brand-border)' }}
                axisLine={{ stroke: 'var(--brand-border)' }}
              />
              <YAxis
                tick={{ fill: 'var(--brand-text-muted)', fontSize: 12 }}
                tickLine={{ stroke: 'var(--brand-border)' }}
                axisLine={{ stroke: 'var(--brand-border)' }}
                domain={[0, 80]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--brand-bg-card)',
                  border: '1px solid var(--brand-border)',
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                }}
                labelStyle={{ color: 'var(--brand-text)', fontWeight: 600, marginBottom: 4 }}
              />
              <ReferenceLine
                y={65}
                stroke="var(--brand-danger)"
                strokeDasharray="5 5"
                strokeWidth={2}
                label={{ value: 'Umbral Crítico', position: 'right', fill: 'var(--brand-danger)', fontSize: 11 }}
              />
              <Line
                type="monotone" dataKey="humidity" name="Humedad"
                stroke="var(--brand-accent)" strokeWidth={2.5}
                dot={{ fill: 'var(--brand-accent)', strokeWidth: 0, r: 4 }}
                activeDot={{ r: 6, fill: 'var(--brand-accent)' }}
              />
              <Line
                type="monotone" dataKey="temperature" name="Temperatura"
                stroke="var(--brand-yellow-dark)" strokeWidth={2.5}
                dot={{ fill: 'var(--brand-yellow-dark)', strokeWidth: 0, r: 4 }}
                activeDot={{ r: 6, fill: 'var(--brand-yellow-dark)' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-4">
          <div className="bg-brand-muted rounded-lg p-3">
            <p className="text-xs text-brand-muted mb-1">Promedio Humedad</p>
            <p className="text-lg font-semibold text-brand">62.3%</p>
          </div>
          <div className="bg-brand-muted rounded-lg p-3">
            <p className="text-xs text-brand-muted mb-1">Promedio Temp.</p>
            <p className="text-lg font-semibold text-brand">23.3°C</p>
          </div>
          <div className="rounded-lg p-3" style={{ backgroundColor: 'var(--brand-red-bg)' }}>
            <p className="text-xs mb-1" style={{ color: 'var(--brand-red-dark)' }}>Días sobre umbral</p>
            <p className="text-lg font-semibold" style={{ color: 'var(--brand-red-dark)' }}>3 días</p>
          </div>
        </div>
      </div>
    </div>
  )
}
