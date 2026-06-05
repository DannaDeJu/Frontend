'use client'

import { useState } from 'react'
import { Header } from '@/components/biosentry/header'
import { NavigationTabs, type ViewType } from '@/components/biosentry/navigation-tabs'
import { KPICards } from '@/components/biosentry/kpi-cards'
import { DigitalTwinMap } from '@/components/biosentry/digital-twin-map'
import { AlertsFeed } from '@/components/biosentry/alerts-feed'
import { SensorTable } from '@/components/biosentry/sensor-table'
import { TimeSeriesChart } from '@/components/biosentry/time-series-chart'
import { MobileInterventionView } from '@/components/biosentry/mobile-intervention'

export default function BioSentryDashboard() {
  const [activeView, setActiveView] = useState<ViewType>('war-room')

  return (
    <div className="min-h-screen bg-brand">
      <Header />
      <NavigationTabs activeView={activeView} onViewChange={setActiveView} />

      <main className="max-w-[1600px] mx-auto px-6 py-6">
        {/* VENTANA A: War Room */}
        {activeView === 'war-room' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <KPICards />
            <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
              <div className="lg:col-span-7">
                <DigitalTwinMap />
              </div>
              <div className="lg:col-span-3 min-h-[500px]">
                <AlertsFeed />
              </div>
            </div>
          </div>
        )}

        {/* VENTANA B: Sensor Explorer */}
        {activeView === 'sensors' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <SensorTable />
            <TimeSeriesChart />
          </div>
        )}

        {/* VENTANA C: Mobile Intervention */}
        {activeView === 'mobile' && (
          <div className="py-6 animate-in fade-in duration-300">
            <div className="text-center mb-8">
              <h2 className="text-xl font-semibold text-brand mb-2">
                Vista de Operador Móvil
              </h2>
              <p className="text-sm text-brand-muted">
                Simulación de la interfaz móvil para el personal de campo
              </p>
            </div>
            <MobileInterventionView />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-brand bg-brand-card mt-12">
        <div className="max-w-[1600px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between text-sm text-brand-muted">
            <p>BioSentry Industrial v2.4.1 | Manejo Integrado de Plagas Predictivo</p>
            <p>Última actualización del sistema: Hace 2 minutos</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
