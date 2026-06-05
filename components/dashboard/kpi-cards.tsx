'use client'

import { AlertTriangle, Radio, Activity, TrendingUp, TrendingDown } from 'lucide-react'

interface KPICardProps {
  title: string
  value: string | number
  subtitle: string
  icon: React.ReactNode
  trend?: {
    value: string
    isPositive: boolean
  }
  variant?: 'default' | 'warning' | 'success'
}

function KPICard({ title, value, subtitle, icon, trend, variant = 'default' }: KPICardProps) {
  const variantStyles = {
    default: {
      iconBg: 'bg-slate-100',
      iconColor: 'text-slate-700',
    },
    warning: {
      iconBg: 'bg-amber-50',
      iconColor: 'text-amber-600',
    },
    success: {
      iconBg: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
    },
  }

  const styles = variantStyles[variant]

  return (
    <div className="bg-white rounded-xl border border-slate-100 p-6 hover:shadow-sm transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
          <p className="text-3xl font-semibold text-slate-900 tracking-tight">{value}</p>
          <p className="text-sm text-slate-500 mt-1">{subtitle}</p>
        </div>
        <div className={`p-3 rounded-xl ${styles.iconBg}`}>
          <div className={styles.iconColor}>{icon}</div>
        </div>
      </div>
      
      {trend && (
        <div className="mt-4 pt-4 border-t border-slate-50 flex items-center gap-2">
          {trend.isPositive ? (
            <TrendingDown className="w-4 h-4 text-emerald-500" />
          ) : (
            <TrendingUp className="w-4 h-4 text-red-500" />
          )}
          <span className={`text-sm font-medium ${trend.isPositive ? 'text-emerald-600' : 'text-red-600'}`}>
            {trend.value}
          </span>
          <span className="text-sm text-slate-400">vs. semana anterior</span>
        </div>
      )}
    </div>
  )
}

export function KPICards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <KPICard
        title="Índice de Riesgo"
        value="2.4"
        subtitle="Nivel bajo-moderado"
        icon={<Activity className="w-5 h-5" />}
        trend={{ value: '12% menor', isPositive: true }}
        variant="default"
      />
      <KPICard
        title="Alertas Activas"
        value={3}
        subtitle="2 preventivas, 1 crítica"
        icon={<AlertTriangle className="w-5 h-5" />}
        trend={{ value: '1 más', isPositive: false }}
        variant="warning"
      />
      <KPICard
        title="Sensores en Línea"
        value="24/24"
        subtitle="100% operativos"
        icon={<Radio className="w-5 h-5" />}
        variant="success"
      />
    </div>
  )
}
