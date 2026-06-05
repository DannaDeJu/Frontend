'use client'

import { Clock, MapPin, ChevronRight } from 'lucide-react'
import { alerts, type RiskLevel } from '@/lib/mock-data'

/* All colours reference global CSS vars so a single edit in globals.css ripples everywhere */
const severityStyles: Record<RiskLevel, { bgVar: string; textVar: string; borderVar: string }> = {
  low:      { bgVar: '--brand-green-bg',  textVar: '--brand-green-dark', borderVar: '--brand-success' },
  moderate: { bgVar: '--brand-yellow-bg', textVar: '--brand-yellow-dark',borderVar: '--brand-warning' },
  critical: { bgVar: '--brand-red-bg',    textVar: '--brand-red-dark',   borderVar: '--brand-danger'  },
}

const severityLabels: Record<RiskLevel, string> = {
  low: 'Informativo',
  moderate: 'Precaución',
  critical: 'Crítico',
}

export function AlertsFeed() {
  return (
    <div className="bg-brand-card rounded-xl border border-brand shadow-sm h-full flex flex-col">
      <div className="p-5 border-b border-brand">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-brand">Alertas de Precursores</h2>
            <p className="text-sm text-brand-muted mt-0.5">Detecciones recientes en tiempo real</p>
          </div>
          <span
            className="px-2.5 py-1 text-xs font-medium rounded-full"
            style={{
              backgroundColor: 'var(--brand-red-bg)',
              color: 'var(--brand-red-dark)',
            }}
          >
            {alerts.filter(a => a.severity === 'critical').length} críticas
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {alerts.map((alert) => {
          const s = severityStyles[alert.severity]
          return (
            <div
              key={alert.id}
              className="rounded-xl border border-brand overflow-hidden border-l-4 hover:shadow-md transition-shadow"
              style={{ borderLeftColor: `var(${s.borderVar})` }}
            >
              <div className="p-4">
                {/* Header */}
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="px-2 py-0.5 rounded text-xs font-medium"
                      style={{
                        backgroundColor: `var(${s.bgVar})`,
                        color: `var(${s.textVar})`,
                      }}
                    >
                      {severityLabels[alert.severity]}
                    </span>
                    <span className="text-xs text-brand-muted font-mono">{alert.id}</span>
                  </div>
                  <div className="flex items-center gap-1 text-brand-muted">
                    <Clock className="w-3 h-3" />
                    <span className="text-xs">{alert.timestamp}</span>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-1.5 mb-2">
                  <MapPin className="w-3.5 h-3.5" style={{ color: 'var(--brand-accent)' }} />
                  <span className="text-sm font-medium text-brand">{alert.zone}</span>
                  <span className="text-xs text-brand-muted">({alert.zoneId})</span>
                </div>

                {/* Precursor */}
                <p className="text-sm text-brand-muted leading-relaxed mb-3">{alert.precursor}</p>

                {/* AI Action */}
                <div
                  className="rounded-lg p-3"
                  style={{ backgroundColor: 'rgba(10,70,153,0.06)' }}
                >
                  <p className="text-xs font-medium mb-1" style={{ color: 'var(--brand-accent)' }}>
                    Acción Sugerida por IA
                  </p>
                  <p className="text-sm" style={{ color: 'var(--brand-primary)' }}>
                    {alert.suggestedAction}
                  </p>
                </div>

                {/* Button */}
                <button
                  className="mt-3 w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: 'var(--brand-primary)',
                    color: 'var(--brand-primary-fg)',
                  }}
                >
                  Ver Detalles
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
