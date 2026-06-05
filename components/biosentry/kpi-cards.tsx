'use client'

import { Activity, AlertTriangle, Radio, TrendingUp, TrendingDown } from 'lucide-react'
import { kpiData } from '@/lib/mock-data'

export function KPICards() {
  const vulnerabilityTrend = kpiData.vulnerabilityIndex > 2.5 ? 'up' : 'down'
  const iotPercentage = Math.round((kpiData.iotStatus.connected / kpiData.iotStatus.total) * 100)

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

      {/* Vulnerability Index */}
      <div className="bg-brand-card rounded-xl border border-brand p-6 shadow-sm">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-brand-muted mb-1">
              Índice Global de Vulnerabilidad
            </p>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-brand">{kpiData.vulnerabilityIndex}</span>
              <span className="text-sm text-brand-muted">/10</span>
            </div>
          </div>
          <div
            className="p-2.5 rounded-xl"
            style={{
              backgroundColor: vulnerabilityTrend === 'up'
                ? 'var(--brand-yellow-bg)'
                : 'var(--brand-green-bg)',
            }}
          >
            <Activity
              className="w-5 h-5"
              style={{
                color: vulnerabilityTrend === 'up'
                  ? 'var(--brand-yellow-dark)'
                  : 'var(--brand-green-dark)',
              }}
            />
          </div>
        </div>
        <div className="mt-4 flex items-center gap-1.5">
          {vulnerabilityTrend === 'up' ? (
            <>
              <TrendingUp className="w-4 h-4" style={{ color: 'var(--brand-yellow-dark)' }} />
              <span className="text-sm font-medium" style={{ color: 'var(--brand-yellow-dark)' }}>+0.3</span>
            </>
          ) : (
            <>
              <TrendingDown className="w-4 h-4" style={{ color: 'var(--brand-green-dark)' }} />
              <span className="text-sm font-medium" style={{ color: 'var(--brand-green-dark)' }}>-0.2</span>
            </>
          )}
          <span className="text-sm text-brand-muted ml-1">vs. ayer</span>
        </div>
      </div>

      {/* Critical Zones */}
      <div className="bg-brand-card rounded-xl border border-brand p-6 shadow-sm">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-brand-muted mb-1">Zonas en Alerta Crítica</p>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-brand">{kpiData.criticalZones}</span>
              <span className="text-sm text-brand-muted">zonas</span>
            </div>
          </div>
          <div className="p-2.5 rounded-xl" style={{ backgroundColor: 'var(--brand-red-bg)' }}>
            <AlertTriangle className="w-5 h-5" style={{ color: 'var(--brand-danger)' }} />
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2">
          <div className="flex -space-x-1">
            {['B2', 'C2'].map((zone) => (
              <span
                key={zone}
                className="inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-medium ring-2 ring-white"
                style={{
                  backgroundColor: 'var(--brand-red-bg)',
                  color: 'var(--brand-red-dark)',
                }}
              >
                {zone}
              </span>
            ))}
          </div>
          <span className="text-sm text-brand-muted">Requieren atención inmediata</span>
        </div>
      </div>

      {/* IoT Status */}
      <div className="bg-brand-card rounded-xl border border-brand p-6 shadow-sm">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-brand-muted mb-1">Estado de la Red IoT</p>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-brand">{iotPercentage}%</span>
              <span className="text-sm text-brand-muted">conectados</span>
            </div>
          </div>
          <div className="p-2.5 rounded-xl" style={{ backgroundColor: 'rgba(10,70,153,0.08)' }}>
            <Radio className="w-5 h-5" style={{ color: 'var(--brand-accent)' }} />
          </div>
        </div>
        <div className="mt-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-sm text-brand-muted">
              {kpiData.iotStatus.connected}/{kpiData.iotStatus.total} sensores
            </span>
            <span className="text-xs font-medium" style={{ color: 'var(--brand-green-dark)' }}>Óptimo</span>
          </div>
          <div className="w-full rounded-full h-1.5" style={{ backgroundColor: 'var(--brand-border)' }}>
            <div
              className="h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${iotPercentage}%`, backgroundColor: 'var(--brand-green)' }}
            />
          </div>
        </div>
      </div>

    </div>
  )
}
