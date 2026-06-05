'use client'

import { 
  AlertTriangle, 
  AlertCircle, 
  Info, 
  Clock, 
  ArrowRight, 
  CheckCircle2,
  Bug,
  Thermometer,
  Droplets
} from 'lucide-react'

type AlertSeverity = 'critical' | 'warning' | 'info'
type AlertStatus = 'active' | 'pending' | 'resolved'

interface Alert {
  id: string
  title: string
  description: string
  zone: string
  severity: AlertSeverity
  status: AlertStatus
  timestamp: string
  suggestedAction: string
  icon: React.ReactNode
}

const alerts: Alert[] = [
  {
    id: '1',
    title: 'Actividad elevada detectada',
    description: 'Incremento del 45% en lecturas de sensores de movimiento',
    zone: 'Producción Centro (B2)',
    severity: 'critical',
    status: 'active',
    timestamp: 'Hace 12 min',
    suggestedAction: 'Inspección inmediata recomendada. Programar fumigación preventiva.',
    icon: <Bug className="w-4 h-4" />,
  },
  {
    id: '2',
    title: 'Humedad fuera de rango',
    description: 'Nivel de humedad al 78%, umbral máximo: 65%',
    zone: 'Zona de Carga (A3)',
    severity: 'warning',
    status: 'active',
    timestamp: 'Hace 34 min',
    suggestedAction: 'Verificar sistema de ventilación. Ajustar HVAC zona A3.',
    icon: <Droplets className="w-4 h-4" />,
  },
  {
    id: '3',
    title: 'Temperatura irregular',
    description: 'Fluctuación de ±3°C detectada en las últimas 2 horas',
    zone: 'Producción Sur (B3)',
    severity: 'warning',
    status: 'pending',
    timestamp: 'Hace 1 hora',
    suggestedAction: 'Monitorear tendencia. Revisar aislamiento térmico.',
    icon: <Thermometer className="w-4 h-4" />,
  },
  {
    id: '4',
    title: 'Mantenimiento preventivo',
    description: 'Sensor S-14 requiere calibración programada',
    zone: 'Almacén Principal (A1)',
    severity: 'info',
    status: 'pending',
    timestamp: 'Hace 3 horas',
    suggestedAction: 'Programar calibración para el próximo turno.',
    icon: <Info className="w-4 h-4" />,
  },
]

const severityConfig: Record<AlertSeverity, { 
  bg: string
  border: string
  icon: React.ReactNode
  iconBg: string
  badge: string
  badgeText: string
}> = {
  critical: {
    bg: 'bg-red-50/50',
    border: 'border-red-100',
    icon: <AlertCircle className="w-4 h-4 text-red-600" />,
    iconBg: 'bg-red-100',
    badge: 'bg-red-100',
    badgeText: 'text-red-700',
  },
  warning: {
    bg: 'bg-amber-50/50',
    border: 'border-amber-100',
    icon: <AlertTriangle className="w-4 h-4 text-amber-600" />,
    iconBg: 'bg-amber-100',
    badge: 'bg-amber-100',
    badgeText: 'text-amber-700',
  },
  info: {
    bg: 'bg-slate-50',
    border: 'border-slate-100',
    icon: <Info className="w-4 h-4 text-slate-500" />,
    iconBg: 'bg-slate-100',
    badge: 'bg-slate-100',
    badgeText: 'text-slate-600',
  },
}

const severityLabels: Record<AlertSeverity, string> = {
  critical: 'Crítico',
  warning: 'Precaución',
  info: 'Informativo',
}

export function AlertsPanel() {
  return (
    <div className="bg-white rounded-xl border border-slate-100 h-full flex flex-col">
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Alertas Preventivas</h2>
          <p className="text-sm text-slate-500">
            {alerts.filter(a => a.status === 'active').length} alertas activas
          </p>
        </div>
        <button className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors flex items-center gap-1">
          Ver historial
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Alerts List */}
      <div className="flex-1 overflow-auto">
        <div className="p-3 space-y-3">
          {alerts.map((alert) => {
            const config = severityConfig[alert.severity]

            return (
              <div
                key={alert.id}
                className={`rounded-xl border p-4 transition-all hover:shadow-sm ${config.bg} ${config.border}`}
              >
                {/* Alert Header */}
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${config.iconBg} flex-shrink-0`}>
                    {alert.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-sm font-semibold text-slate-900">
                        {alert.title}
                      </h3>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide ${config.badge} ${config.badgeText}`}>
                        {severityLabels[alert.severity]}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 mt-1">{alert.description}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="text-xs text-slate-500 font-medium">{alert.zone}</span>
                      <span className="text-slate-300">•</span>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {alert.timestamp}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Suggested Action */}
                <div className="mt-3 pt-3 border-t border-slate-100/80">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1">
                        Acción Sugerida
                      </p>
                      <p className="text-sm text-slate-700">{alert.suggestedAction}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-3">
                    <button className="flex-1 px-3 py-2 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors">
                      Tomar acción
                    </button>
                    <button className="px-3 py-2 text-sm font-medium text-slate-600 bg-white rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors">
                      Descartar
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
