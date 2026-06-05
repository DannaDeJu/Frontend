'use client'

import { Shield, Bell, Settings, Wifi, Clock } from 'lucide-react'

interface HeaderProps {
  plantName?: string
}

export function Header({ plantName = 'Planta Monterrey Norte' }: HeaderProps) {
  return (
    <header className="bg-brand-card border-b border-brand">
      <div className="max-w-[1600px] mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo & Brand */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: 'var(--brand-primary)' }}
              >
                <Shield className="w-5 h-5" style={{ color: 'var(--brand-green)' }} />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-brand tracking-tight">
                  BioSentry Industrial
                </h1>
                <p className="text-xs text-brand-muted">{plantName}</p>
              </div>
            </div>
          </div>

          {/* Status Badge */}
          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-2 px-4 py-2 bg-brand-muted rounded-xl border border-brand">
              <span className="relative flex h-2.5 w-2.5">
                <span
                  className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                  style={{ backgroundColor: 'var(--brand-green)' }}
                />
                <span
                  className="relative inline-flex rounded-full h-2.5 w-2.5"
                  style={{ backgroundColor: 'var(--brand-green)' }}
                />
              </span>
              <span className="text-sm font-medium text-brand">Sistema en Línea</span>
            </div>

            <div className="flex items-center gap-2 text-brand-muted text-sm">
              <Clock className="w-4 h-4" />
              <span>Última sincronización: 08:47:33</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button className="relative p-2.5 rounded-xl hover:bg-brand-muted transition-colors">
              <Bell className="w-5 h-5 text-brand-muted" />
              <span
                className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
                style={{ backgroundColor: 'var(--brand-danger)' }}
              />
            </button>
            <button className="p-2.5 rounded-xl hover:bg-brand-muted transition-colors">
              <Wifi className="w-5 h-5 text-brand-muted" />
            </button>
            <button className="p-2.5 rounded-xl hover:bg-brand-muted transition-colors">
              <Settings className="w-5 h-5 text-brand-muted" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
