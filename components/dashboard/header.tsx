'use client'

import { Shield, Wifi, Settings, Bell } from 'lucide-react'

export function Header() {
  return (
    <header className="bg-white border-b border-slate-100">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo & System Name */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-900">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-slate-900 tracking-tight">
                PestGuard Pro
              </h1>
              <p className="text-xs text-slate-500">
                Sistema de Monitoreo Predictivo
              </p>
            </div>
          </div>

          {/* Status & Actions */}
          <div className="flex items-center gap-6">
            {/* System Status */}
            <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 rounded-xl border border-emerald-100">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-sm font-medium text-emerald-700">
                Sistema Operativo
              </span>
              <Wifi className="w-4 h-4 text-emerald-600" />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button className="relative p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors border border-slate-100">
                <Bell className="w-5 h-5 text-slate-600" />
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[10px] font-semibold text-white">
                  3
                </span>
              </button>
              <button className="p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors border border-slate-100">
                <Settings className="w-5 h-5 text-slate-600" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
