'use client'

import { useState } from 'react'
import { Thermometer, Droplets, MapPin } from 'lucide-react'
import { zones, type Zone, type RiskLevel } from '@/lib/mock-data'

const riskVars: Record<RiskLevel, { bg: string; border: string; pulse: boolean }> = {
  low:      { bg: 'var(--brand-green-bg)',  border: 'var(--brand-success)', pulse: false },
  moderate: { bg: 'var(--brand-yellow-bg)', border: 'var(--brand-warning)', pulse: false },
  critical: { bg: 'var(--brand-red-bg)',    border: 'var(--brand-danger)',  pulse: true  },
}

const riskLabels: Record<RiskLevel, string> = {
  low: 'Bajo',
  moderate: 'Moderado',
  critical: 'Crítico',
}

const riskTextVars: Record<RiskLevel, string> = {
  low: 'var(--brand-green-dark)',
  moderate: 'var(--brand-yellow-dark)',
  critical: 'var(--brand-red-dark)',
}

export function DigitalTwinMap() {
  const [selectedZone, setSelectedZone] = useState<Zone | null>(null)

  const grid = [
    [zones[0], zones[1], zones[2]],
    [zones[3], zones[4], zones[5]],
    [zones[6], zones[7], zones[8]],
  ]

  return (
    <div className="bg-brand-card rounded-xl border border-brand shadow-sm h-full">
      <div className="p-5 border-b border-brand">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-brand">Gemelo Digital - Planta</h2>
            <p className="text-sm text-brand-muted mt-0.5">Vista arquitectónica en tiempo real</p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            {(['low','moderate','critical'] as RiskLevel[]).map((r) => (
              <div key={r} className="flex items-center gap-1.5">
                <span
                  className="w-3 h-3 rounded border"
                  style={{
                    backgroundColor: riskVars[r].bg,
                    borderColor: riskVars[r].border,
                  }}
                />
                <span className="text-brand-muted">{riskLabels[r]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="p-5">
        <div className="grid grid-cols-3 gap-3 mb-4">
          {grid.map((row) =>
            row.map((zone) => {
              const rv = riskVars[zone.risk]
              const isSelected = selectedZone?.id === zone.id
              return (
                <button
                  key={zone.id}
                  onClick={() => setSelectedZone(zone)}
                  className={`relative p-4 rounded-xl border-2 transition-all duration-300 hover:scale-[1.02] hover:shadow-md ${rv.pulse ? 'animate-pulse' : ''}`}
                  style={{
                    backgroundColor: rv.bg,
                    borderColor: isSelected ? 'var(--brand-accent)' : rv.border,
                    boxShadow: isSelected ? `0 0 0 2px var(--brand-accent)` : undefined,
                  }}
                >
                  <div className="text-left">
                    <span className="text-xs font-mono text-brand-muted">{zone.id}</span>
                    <p className="text-sm font-medium text-brand mt-0.5 leading-tight">{zone.name}</p>
                  </div>
                  {zone.risk === 'critical' && (
                    <span className="absolute top-2 right-2 flex h-2 w-2">
                      <span
                        className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                        style={{ backgroundColor: 'var(--brand-danger)' }}
                      />
                      <span
                        className="relative inline-flex rounded-full h-2 w-2"
                        style={{ backgroundColor: 'var(--brand-danger)' }}
                      />
                    </span>
                  )}
                </button>
              )
            })
          )}
        </div>

        {selectedZone && (
          <div className="bg-brand-muted rounded-xl p-4 border border-brand">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" style={{ color: 'var(--brand-accent)' }} />
                <span className="font-medium text-brand">{selectedZone.name}</span>
                <span className="text-xs text-brand-muted font-mono">({selectedZone.id})</span>
              </div>
              <span
                className="text-xs font-medium px-2 py-0.5 rounded-full"
                style={{
                  backgroundColor: riskVars[selectedZone.risk].bg,
                  color: riskTextVars[selectedZone.risk],
                  border: `1px solid ${riskVars[selectedZone.risk].border}`,
                }}
              >
                Riesgo {riskLabels[selectedZone.risk]}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2 bg-brand-card rounded-lg px-3 py-2">
                <Thermometer className="w-4 h-4 text-brand-muted" />
                <div>
                  <p className="text-xs text-brand-muted">Temperatura</p>
                  <p className="text-sm font-semibold text-brand">{selectedZone.temperature}°C</p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-brand-card rounded-lg px-3 py-2">
                <Droplets className="w-4 h-4 text-brand-muted" />
                <div>
                  <p className="text-xs text-brand-muted">Humedad</p>
                  <p className="text-sm font-semibold text-brand">{selectedZone.humidity}%</p>
                </div>
              </div>
            </div>
            <p className="text-xs text-brand-muted mt-3">
              Última actualización: {selectedZone.lastUpdate}
            </p>
          </div>
        )}

        {!selectedZone && (
          <div className="bg-brand-muted rounded-xl p-4 border border-brand text-center">
            <p className="text-sm text-brand-muted">Selecciona una zona para ver detalles</p>
          </div>
        )}
      </div>
    </div>
  )
}
