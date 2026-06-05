'use client'

import { LayoutDashboard, Radio, Smartphone } from 'lucide-react'

export type ViewType = 'war-room' | 'sensors' | 'mobile'

interface NavigationTabsProps {
  activeView: ViewType
  onViewChange: (view: ViewType) => void
}

const tabs: { id: ViewType; label: string; icon: React.ElementType; description: string }[] = [
  { id: 'war-room', label: 'War Room',  icon: LayoutDashboard, description: 'Dashboard Ejecutivo' },
  { id: 'sensors',  label: 'Sensores',  icon: Radio,            description: 'Explorador IoT'     },
  { id: 'mobile',   label: 'Operador',  icon: Smartphone,       description: 'Vista Móvil'        },
]

export function NavigationTabs({ activeView, onViewChange }: NavigationTabsProps) {
  return (
    <div className="bg-brand-card border-b border-brand">
      <div className="max-w-[1600px] mx-auto px-6">
        <nav className="flex items-center gap-1">
          {tabs.map((tab) => {
            const isActive = activeView === tab.id
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => onViewChange(tab.id)}
                className="relative flex items-center gap-2 px-5 py-4 text-sm font-medium transition-colors"
                style={{
                  color: isActive ? 'var(--brand-green-dark)' : 'var(--brand-text-muted)',
                }}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                <span
                  className="hidden md:inline text-xs font-normal"
                  style={{ color: isActive ? 'var(--brand-green)' : 'var(--brand-text-muted)' }}
                >
                  {tab.description}
                </span>

                {isActive && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-0.5 rounded-t-full"
                    style={{ backgroundColor: 'var(--brand-green)' }}
                  />
                )}
              </button>
            )
          })}
        </nav>
      </div>
    </div>
  )
}
