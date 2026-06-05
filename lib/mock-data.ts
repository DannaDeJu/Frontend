// Types
export type RiskLevel = 'low' | 'moderate' | 'critical'

export interface Zone {
  id: string
  name: string
  risk: RiskLevel
  lastUpdate: string
  temperature: number
  humidity: number
}

export interface Sensor {
  id: string
  type: 'humidity' | 'temperature' | 'ultrasonic' | 'motion'
  typeName: string
  zone: string
  battery: number
  signal: number
  lastReading: string
  value: number
  unit: string
  edgeAI: boolean
}

export interface Alert {
  id: string
  zone: string
  zoneId: string
  precursor: string
  severity: RiskLevel
  timestamp: string
  suggestedAction: string
  points: number
}

export interface TimeSeriesData {
  date: string
  humidity: number
  temperature: number
  criticalThreshold: number
}

// Mock Data
export const zones: Zone[] = [
  { id: 'A1', name: 'Recepción MP', risk: 'low', lastUpdate: '08:45', temperature: 18, humidity: 42 },
  { id: 'A2', name: 'Almacén Seco', risk: 'moderate', lastUpdate: '08:42', temperature: 22, humidity: 58 },
  { id: 'A3', name: 'Cuarto Frío', risk: 'low', lastUpdate: '08:44', temperature: 4, humidity: 35 },
  { id: 'B1', name: 'Área de Lavado', risk: 'low', lastUpdate: '08:43', temperature: 20, humidity: 65 },
  { id: 'B2', name: 'Cocina Central', risk: 'critical', lastUpdate: '08:46', temperature: 26, humidity: 72 },
  { id: 'B3', name: 'Preparación', risk: 'moderate', lastUpdate: '08:41', temperature: 21, humidity: 55 },
  { id: 'C1', name: 'Embarques', risk: 'low', lastUpdate: '08:40', temperature: 19, humidity: 48 },
  { id: 'C2', name: 'Residuos', risk: 'critical', lastUpdate: '08:47', temperature: 24, humidity: 68 },
  { id: 'C3', name: 'Oficinas', risk: 'low', lastUpdate: '08:39', temperature: 22, humidity: 45 },
]

export const sensors: Sensor[] = [
  { id: 'SNS-001', type: 'humidity', typeName: 'Humedad Ambiente', zone: 'Cocina Central', battery: 92, signal: 98, lastReading: '08:46:22', value: 72, unit: '%', edgeAI: true },
  { id: 'SNS-002', type: 'temperature', typeName: 'Temperatura', zone: 'Cuarto Frío', battery: 88, signal: 95, lastReading: '08:44:15', value: 4.2, unit: '°C', edgeAI: true },
  { id: 'SNS-003', type: 'ultrasonic', typeName: 'Ultrasonido Residuos', zone: 'Residuos', battery: 76, signal: 87, lastReading: '08:47:01', value: 85, unit: '%', edgeAI: true },
  { id: 'SNS-004', type: 'humidity', typeName: 'Humedad Ambiente', zone: 'Almacén Seco', battery: 95, signal: 99, lastReading: '08:42:33', value: 58, unit: '%', edgeAI: false },
  { id: 'SNS-005', type: 'temperature', typeName: 'Temperatura', zone: 'Cocina Central', battery: 84, signal: 92, lastReading: '08:46:18', value: 26.1, unit: '°C', edgeAI: true },
  { id: 'SNS-006', type: 'motion', typeName: 'Detección Movimiento', zone: 'Almacén Seco', battery: 91, signal: 94, lastReading: '08:41:45', value: 3, unit: 'eventos', edgeAI: false },
  { id: 'SNS-007', type: 'ultrasonic', typeName: 'Ultrasonido Residuos', zone: 'Área de Lavado', battery: 82, signal: 89, lastReading: '08:43:12', value: 45, unit: '%', edgeAI: true },
  { id: 'SNS-008', type: 'humidity', typeName: 'Humedad Ambiente', zone: 'Embarques', battery: 97, signal: 96, lastReading: '08:40:55', value: 48, unit: '%', edgeAI: false },
]

export const alerts: Alert[] = [
  {
    id: 'ALT-001',
    zone: 'Cocina Central',
    zoneId: 'B2',
    precursor: 'Temperatura elevada (26°C) combinada con humedad alta (72%) detectada. Condiciones óptimas para proliferación de vectores.',
    severity: 'critical',
    timestamp: '08:46',
    suggestedAction: 'Activar extractor de aire y reducir temperatura a 20°C. Verificar sellado de ventanas.',
    points: 75,
  },
  {
    id: 'ALT-002',
    zone: 'Residuos',
    zoneId: 'C2',
    precursor: 'Sensor reporta contenedor de residuos abierto por más de 2 horas. Nivel de llenado al 85%.',
    severity: 'critical',
    timestamp: '08:47',
    suggestedAction: 'Cerrar contenedor inmediatamente. Programar recolección urgente antes de las 10:00.',
    points: 100,
  },
  {
    id: 'ALT-003',
    zone: 'Almacén Seco',
    zoneId: 'A2',
    precursor: 'Humedad relativa en 58%, superando umbral de 55%. Posible condensación en empaques.',
    severity: 'moderate',
    timestamp: '08:42',
    suggestedAction: 'Activar deshumidificador portátil. Revisar integridad de empaques en estantería B.',
    points: 50,
  },
  {
    id: 'ALT-004',
    zone: 'Preparación',
    zoneId: 'B3',
    precursor: 'Detección de micro-fisura en sellado de puerta principal. Posible punto de entrada.',
    severity: 'moderate',
    timestamp: '08:35',
    suggestedAction: 'Aplicar sellador temporal y programar mantenimiento correctivo para mañana.',
    points: 50,
  },
]

export const timeSeriesData: TimeSeriesData[] = [
  { date: 'Lun', humidity: 52, temperature: 21, criticalThreshold: 65 },
  { date: 'Mar', humidity: 58, temperature: 22, criticalThreshold: 65 },
  { date: 'Mié', humidity: 61, temperature: 23, criticalThreshold: 65 },
  { date: 'Jue', humidity: 55, temperature: 21, criticalThreshold: 65 },
  { date: 'Vie', humidity: 68, temperature: 25, criticalThreshold: 65 },
  { date: 'Sáb', humidity: 72, temperature: 26, criticalThreshold: 65 },
  { date: 'Hoy', humidity: 70, temperature: 25, criticalThreshold: 65 },
]

export const kpiData = {
  vulnerabilityIndex: 2.8,
  criticalZones: 2,
  iotStatus: { connected: 47, total: 48 },
  lastSync: '08:47:33',
}
