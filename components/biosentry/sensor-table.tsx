'use client'

import { Battery, Wifi, Cpu, Droplets, Thermometer, Radio, Move } from 'lucide-react'
import { sensors, type Sensor } from '@/lib/mock-data'

const typeIcons: Record<Sensor['type'], React.ElementType> = {
  humidity:    Droplets,
  temperature: Thermometer,
  ultrasonic:  Radio,
  motion:      Move,
}

function getBatteryColor(level: number): string {
  if (level >= 80) return 'var(--brand-success)'
  if (level >= 50) return 'var(--brand-warning-fg)' // dark yellow
  return 'var(--brand-danger)'
}

function getSignalBars(signal: number): number {
  if (signal >= 90) return 4
  if (signal >= 70) return 3
  if (signal >= 50) return 2
  return 1
}

export function SensorTable() {
  return (
    <div className="bg-brand-card rounded-xl border border-brand shadow-sm">
      <div className="p-5 border-b border-brand">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-brand">Explorador de Sensores IoT</h2>
            <p className="text-sm text-brand-muted mt-0.5">Nodos activos en la red de monitoreo</p>
          </div>
          <span className="px-3 py-1.5 bg-brand-muted text-brand text-sm font-medium rounded-lg border border-brand">
            {sensors.length} sensores
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-brand-muted border-b border-brand">
              {['ID Sensor','Tipo','Zona','Batería','Señal','Última Lectura','Valor','Procesamiento'].map((h) => (
                <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-brand-muted uppercase tracking-wider">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-brand">
            {sensors.map((sensor) => {
              const Icon = typeIcons[sensor.type]
              const signalBars = getSignalBars(sensor.signal)
              return (
                <tr key={sensor.id} className="hover:bg-brand-muted/50 transition-colors">
                  <td className="px-5 py-4">
                    <span className="font-mono text-sm text-brand">{sensor.id}</span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: 'rgba(10,70,153,0.08)' }}
                      >
                        <Icon className="w-4 h-4" style={{ color: 'var(--brand-accent)' }} />
                      </div>
                      <span className="text-sm text-brand-muted">{sensor.typeName}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-sm text-brand">{sensor.zone}</span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1.5">
                      <Battery className="w-4 h-4" style={{ color: getBatteryColor(sensor.battery) }} />
                      <span className="text-sm text-brand-muted">{sensor.battery}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <div className="flex items-end gap-0.5 h-4">
                        {[1, 2, 3, 4].map((bar) => (
                          <div
                            key={bar}
                            className="w-1 rounded-sm transition-colors"
                            style={{
                              height: `${bar * 25}%`,
                              backgroundColor: bar <= signalBars
                                ? 'var(--brand-success)'
                                : 'var(--brand-border)',
                            }}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-brand-muted ml-1">{sensor.signal}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-sm text-brand-muted font-mono">{sensor.lastReading}</span>
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-sm font-semibold text-brand">
                      {sensor.value} {sensor.unit}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    {sensor.edgeAI ? (
                      <span
                        className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-lg"
                        style={{
                          backgroundColor: 'rgba(167,139,250,0.12)',
                          color: '#7C3AED',
                        }}
                      >
                        <Cpu className="w-3 h-3" />
                        Edge AI
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-1 bg-brand-muted text-brand-muted text-xs font-medium rounded-lg">
                        <Wifi className="w-3 h-3" />
                        Cloud
                      </span>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
