'use client'

import { useState } from 'react'
import { MapPin, Clock, Sparkles, CheckCircle2, Trophy, Star, Shield } from 'lucide-react'
import { alerts, type RiskLevel } from '@/lib/mock-data'

const severityVars: Record<RiskLevel, { borderVar: string; dotVar: string }> = {
  low:      { borderVar: '--brand-success', dotVar: '--brand-success' },
  moderate: { borderVar: '--brand-warning', dotVar: '--brand-warning' },
  critical: { borderVar: '--brand-danger',  dotVar: '--brand-danger'  },
}

const severityLabels: Record<RiskLevel, string> = {
  low: 'Baja',
  moderate: 'Media',
  critical: 'Alta',
}

export function MobileInterventionView() {
  const [completedAlerts, setCompletedAlerts] = useState<string[]>([])
  const [totalPoints, setTotalPoints] = useState(150)
  const [showPointsAnimation, setShowPointsAnimation] = useState<string | null>(null)

  const handleCompleteAlert = (alertId: string, points: number) => {
    if (completedAlerts.includes(alertId)) return
    setShowPointsAnimation(alertId)
    setTimeout(() => {
      setCompletedAlerts([...completedAlerts, alertId])
      setTotalPoints(prev => prev + points)
      setShowPointsAnimation(null)
    }, 1500)
  }

  const pendingAlerts = alerts.filter(a => !completedAlerts.includes(a.id))

  return (
    <div className="max-w-[390px] mx-auto">
      {/* Mobile Frame */}
      <div className="rounded-[3rem] p-3 shadow-2xl" style={{ backgroundColor: 'var(--brand-primary)' }}>
        <div className="bg-brand-card rounded-[2.25rem] overflow-hidden min-h-[780px] flex flex-col">

          {/* Status Bar */}
          <div className="bg-brand-muted px-6 py-2 flex items-center justify-between">
            <span className="text-xs font-medium text-brand">9:41</span>
            <div className="flex items-center gap-1">
              <div className="w-4 h-2 flex items-end gap-0.5">
                {[1, 2, 3, 4].map((bar) => (
                  <div key={bar} className="w-0.5 rounded-sm" style={{ height: `${bar * 25}%`, backgroundColor: 'var(--brand-text)' }} />
                ))}
              </div>
              <span className="text-xs text-brand">5G</span>
            </div>
          </div>

          {/* App Header */}
          <div className="bg-brand-card px-5 py-4 border-b border-brand">
            <div className="flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: 'var(--brand-primary)' }}
              >
                <Shield className="w-5 h-5" style={{ color: 'var(--brand-green)' }} />
              </div>
              <div>
                <h1 className="text-base font-semibold text-brand">Centro de Acción</h1>
                <p className="text-xs text-brand-muted">Intervenciones Preventivas</p>
              </div>
            </div>

            {/* Points Badge */}
            <div
              className="mt-4 rounded-xl p-3 border"
              style={{
                background: 'linear-gradient(to right, var(--brand-yellow-bg), rgba(255,230,0,0.2))',
                borderColor: 'var(--brand-yellow-dark)',
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: 'var(--brand-yellow-bg)' }}
                  >
                    <Trophy className="w-4 h-4" style={{ color: 'var(--brand-yellow-dark)' }} />
                  </div>
                  <div>
                    <p className="text-xs font-medium" style={{ color: 'var(--brand-warning-fg)' }}>
                      Puntos de Bioseguridad
                    </p>
                    <p className="text-lg font-bold" style={{ color: 'var(--brand-warning-fg)' }}>
                      {totalPoints} pts
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3].map((star) => (
                    <Star key={star} className="w-4 h-4" style={{ color: 'var(--brand-yellow-dark)', fill: 'var(--brand-yellow-dark)' }} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Alerts List */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-brand-muted">
            <p className="text-xs font-medium text-brand-muted uppercase tracking-wider px-1 mb-2">
              {pendingAlerts.length} Acciones Pendientes
            </p>

            {alerts.map((alert) => {
              const sv = severityVars[alert.severity]
              const isCompleted = completedAlerts.includes(alert.id)
              const isAnimating = showPointsAnimation === alert.id

              return (
                <div
                  key={alert.id}
                  className="bg-brand-card rounded-2xl border border-brand overflow-hidden border-l-4 transition-all duration-300"
                  style={{
                    borderLeftColor: `var(${sv.borderVar})`,
                    opacity: isCompleted ? 0.6 : 1,
                    transform: isCompleted ? 'scale(0.98)' : 'scale(1)',
                  }}
                >
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: `var(${sv.dotVar})` }}
                        />
                        <span className="text-xs font-medium text-brand-muted">
                          Urgencia {severityLabels[alert.severity]}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-brand-muted">
                        <Clock className="w-3 h-3" />
                        <span className="text-xs">{alert.timestamp}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 mb-2">
                      <MapPin className="w-4 h-4" style={{ color: 'var(--brand-accent)' }} />
                      <span className="text-sm font-semibold text-brand">{alert.zone}</span>
                    </div>

                    <p className="text-sm text-brand-muted leading-relaxed mb-3">{alert.precursor}</p>

                    <div
                      className="rounded-xl p-3 mb-3"
                      style={{ backgroundColor: 'rgba(10,70,153,0.06)' }}
                    >
                      <div className="flex items-center gap-1.5 mb-1">
                        <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--brand-accent)' }} />
                        <span className="text-xs font-semibold" style={{ color: 'var(--brand-accent)' }}>
                          Acción Sugerida por IA
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--brand-primary)' }}>
                        {alert.suggestedAction}
                      </p>
                    </div>

                    {isCompleted ? (
                      <div
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium rounded-xl"
                        style={{ backgroundColor: 'var(--brand-green-bg)', color: 'var(--brand-green-dark)' }}
                      >
                        <CheckCircle2 className="w-5 h-5" />
                        Completado
                      </div>
                    ) : isAnimating ? (
                      <div
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold rounded-xl animate-pulse"
                        style={{ backgroundColor: 'var(--brand-yellow-bg)', color: 'var(--brand-warning-fg)' }}
                      >
                        <Trophy className="w-5 h-5" />
                        +{alert.points} Puntos de Bioseguridad
                      </div>
                    ) : (
                      <button
                        onClick={() => handleCompleteAlert(alert.id, alert.points)}
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium rounded-xl transition-all active:scale-[0.98]"
                        style={{
                          backgroundColor: 'var(--brand-primary)',
                          color: 'var(--brand-primary-fg)',
                        }}
                      >
                        <CheckCircle2 className="w-5 h-5" />
                        Validar y Cerrar Alerta
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Bottom Navigation */}
          <div className="bg-brand-card border-t border-brand px-6 py-3 pb-6">
            <div className="flex items-center justify-around">
              <button className="flex flex-col items-center gap-1">
                <Shield className="w-5 h-5" style={{ color: 'var(--brand-accent)' }} />
                <span className="text-xs font-medium" style={{ color: 'var(--brand-accent)' }}>Acciones</span>
              </button>
              <button className="flex flex-col items-center gap-1">
                <MapPin className="w-5 h-5 text-brand-muted" />
                <span className="text-xs text-brand-muted">Mapa</span>
              </button>
              <button className="flex flex-col items-center gap-1">
                <Trophy className="w-5 h-5 text-brand-muted" />
                <span className="text-xs text-brand-muted">Ranking</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
