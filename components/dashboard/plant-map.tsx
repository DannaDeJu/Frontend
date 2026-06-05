'use client'

import { useState } from 'react'
import { Maximize2, ZoomIn, ZoomOut, Layers } from 'lucide-react'

type RiskLevel = 'low' | 'medium' | 'high'

interface Room {
  id: string
  name: string
  risk: RiskLevel
  sensors: number
  lastActivity: string
}

const rooms: Room[] = [
  { id: 'A1', name: 'Almacén Principal', risk: 'low', sensors: 4, lastActivity: 'Hace 5 min' },
  { id: 'A2', name: 'Área de Recepción', risk: 'low', sensors: 2, lastActivity: 'Hace 12 min' },
  { id: 'A3', name: 'Zona de Carga', risk: 'medium', sensors: 3, lastActivity: 'Hace 2 min' },
  { id: 'B1', name: 'Producción Norte', risk: 'low', sensors: 4, lastActivity: 'Hace 8 min' },
  { id: 'B2', name: 'Producción Centro', risk: 'high', sensors: 4, lastActivity: 'Hace 1 min' },
  { id: 'B3', name: 'Producción Sur', risk: 'medium', sensors: 3, lastActivity: 'Hace 4 min' },
  { id: 'C1', name: 'Empaque A', risk: 'low', sensors: 2, lastActivity: 'Hace 15 min' },
  { id: 'C2', name: 'Empaque B', risk: 'low', sensors: 2, lastActivity: 'Hace 9 min' },
  { id: 'C3', name: 'Despacho', risk: 'low', sensors: 2, lastActivity: 'Hace 7 min' },
]

const riskStyles: Record<RiskLevel, { bg: string; border: string; text: string; dot: string }> = {
  low: {
    bg: 'bg-emerald-500/10 hover:bg-emerald-500/15',
    border: 'border-emerald-200',
    text: 'text-emerald-700',
    dot: 'bg-emerald-500',
  },
  medium: {
    bg: 'bg-amber-500/10 hover:bg-amber-500/15',
    border: 'border-amber-200',
    text: 'text-amber-700',
    dot: 'bg-amber-500',
  },
  high: {
    bg: 'bg-red-500/10 hover:bg-red-500/15',
    border: 'border-red-200',
    text: 'text-red-700',
    dot: 'bg-red-500',
  },
}

const riskLabels: Record<RiskLevel, string> = {
  low: 'Bajo',
  medium: 'Moderado',
  high: 'Alto',
}

export function PlantMap() {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null)

  return (
    <div className="bg-white rounded-xl border border-slate-100 h-full flex flex-col">
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Mapa de Planta</h2>
          <p className="text-sm text-slate-500">Vista general de riesgo por zona</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-lg hover:bg-slate-50 transition-colors border border-slate-100">
            <ZoomOut className="w-4 h-4 text-slate-500" />
          </button>
          <button className="p-2 rounded-lg hover:bg-slate-50 transition-colors border border-slate-100">
            <ZoomIn className="w-4 h-4 text-slate-500" />
          </button>
          <button className="p-2 rounded-lg hover:bg-slate-50 transition-colors border border-slate-100">
            <Maximize2 className="w-4 h-4 text-slate-500" />
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="px-5 py-3 border-b border-slate-50 flex items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
          <span className="text-xs font-medium text-slate-600">Riesgo Bajo</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-amber-500"></span>
          <span className="text-xs font-medium text-slate-600">Riesgo Moderado</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500"></span>
          <span className="text-xs font-medium text-slate-600">Riesgo Alto</span>
        </div>
      </div>

      {/* Map Grid */}
      <div className="flex-1 p-5">
        <div className="grid grid-cols-3 gap-3 h-full">
          {rooms.map((room) => {
            const styles = riskStyles[room.risk]
            const isSelected = selectedRoom?.id === room.id

            return (
              <button
                key={room.id}
                onClick={() => setSelectedRoom(room)}
                className={`
                  relative rounded-xl border transition-all duration-300 p-4
                  ${styles.bg} ${styles.border}
                  ${isSelected ? 'ring-2 ring-slate-900 ring-offset-2' : ''}
                  flex flex-col items-start justify-between text-left
                `}
              >
                {/* Room ID Badge */}
                <div className="flex items-center justify-between w-full">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    {room.id}
                  </span>
                  <span className={`w-2 h-2 rounded-full ${styles.dot} ${room.risk === 'high' ? 'animate-pulse' : ''}`}></span>
                </div>

                {/* Room Info */}
                <div className="mt-auto">
                  <p className="text-sm font-medium text-slate-900 leading-tight">
                    {room.name}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`text-xs font-medium ${styles.text}`}>
                      {riskLabels[room.risk]}
                    </span>
                    <span className="text-slate-300">•</span>
                    <span className="text-xs text-slate-500">
                      {room.sensors} sensores
                    </span>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Selected Room Details */}
      {selectedRoom && (
        <div className="px-5 py-4 border-t border-slate-100 bg-slate-50/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl ${riskStyles[selectedRoom.risk].bg} flex items-center justify-center`}>
                <Layers className={`w-5 h-5 ${riskStyles[selectedRoom.risk].text}`} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">{selectedRoom.name}</p>
                <p className="text-xs text-slate-500">Última actividad: {selectedRoom.lastActivity}</p>
              </div>
            </div>
            <button className="px-4 py-2 text-sm font-medium text-slate-700 bg-white rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors">
              Ver detalles
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
