export type BoardStage = 'ingreso_pendiente' | 'estable' | 'en_alerta' | 'telecontrol_hoy' | 'alta_probable';
export type ModalidadSeguimiento = 'presencial' | 'telecontrol' | 'mixto';
export type RiesgoLevel = 'bajo' | 'medio' | 'alto' | 'critico';
export type MacroZona = 'urbana' | 'periurbana' | 'rural';

export interface Localidad {
  nombre: string;
  coordenadas: { lat: number; lng: number };
  zona: MacroZona;
}

export interface Domicilio {
  direccion: string;
  localidad: string;
  coordenadas: { lat: number; lng: number };
}

export interface Paciente {
  id: string;
  nombre: string;
  rut: string;
  fechaNacimiento: string;
  episodios: Episodio[];
  consentimiento: Consentimiento;
  domicilio?: Domicilio;
  telefono?: string;
  diagnosticoResumido?: string;
  riesgo?: RiesgoLevel;
  modalidadSeguimiento?: ModalidadSeguimiento;
  profesionalResponsable?: string;
  ultimaAtencion?: string;
  nextAction?: string;
  boardStage?: BoardStage;
  routeAssignment?: {
    macroZona?: MacroZona;
    orden?: number;
    assigned?: boolean;
  };
  urgencia?: 'programada' | 'urgente' | 'diferible';
  timeWindow?: { inicio: string; fin: string };
}

export interface Episodio {
  id: string;
  codigo: string;
  fechaIngreso: string;
  tipo: 'urgencia' | 'hospitalizado' | 'ambulatorio';
  estado: 'activo' | 'alta' | 'derivado';
  motivoConsulta: string;
  diagnostico?: string;
}

export interface Consentimiento {
  id: string;
  estado: 'pendiente' | 'otorgado' | 'rechazado' | 'revocado';
  fechaSolicitud: string;
  fechaRespuesta?: string;
  metodo: 'digital' | 'presencial' | 'telefonico';
  versiones: ConsentimientoVersion[];
}

export interface ConsentimientoVersion {
  version: string;
  fecha: string;
  aceptada: boolean;
  ip?: string;
}

export interface SesionTeleatencion {
  id: string;
  episodioId: string;
  pacienteId: string;
  profesionalId: string;
  tipo: 'paciente' | 'interconsulta';
  estado: 'programada' | 'en_espera' | 'activa' | 'finalizada' | 'cancelada';
  fechaProgramada: string;
  fechaInicio?: string;
  fechaFin?: string;
  duracionMinutos?: number;
  calidadVideo: 'excelente' | 'buena' | 'regular' | 'mala';
  calidadAudio: 'excelente' | 'buena' | 'regular' | 'mala';
  motivoInterconsulta?: string;
  profesionalOrigen?: string;
  notas: NotaSesion[];
  registroClinico?: RegistroClinico;
}

export interface NotaSesion {
  id: string;
  timestamp: string;
  autor: string;
  tipo: 'nota' | 'alerta' | 'observacion';
  contenido: string;
}

export interface RegistroClinico {
  id: string;
  sesionId: string;
  fechaCreacion: string;
  motivo: string;
  subjetivo: string;
  objetivo: string;
  plan: string;
  medicamentos?: string;
  examenes?: string;
  recomendaciones: string;
  followUp: string;
  impressions: string[];
}

export interface Profesional {
  id: string;
  nombre: string;
  rut: string;
  rol: 'medico' | 'enfermera' | 'tec_enfermeria' | 'regulador';
  especialidad?: string;
  servicio: string;
  avatar?: string;
}

export interface AlertaSistema {
  id: string;
  tipo: 'info' | 'warning' | 'error' | 'success';
  titulo: string;
  mensaje: string;
  timestamp: string;
  leida: boolean;
}

export type ConnectionQuality = 'excelente' | 'buena' | 'regular' | 'mala' | 'sin_conexion';

export interface NetworkState {
  quality: ConnectionQuality;
  latency: number;
  packetLoss: number;
}

export interface RouteMetrics {
  visitasEstimadas: number;
  kmRecorrido: number;
  duracionMinutos: number;
  urgenciaLoad: number;
  timeWindow: { inicio: string; fin: string };
}

export interface RouteVehicle {
  id: string;
  nombre: string;
  macroZona: MacroZona;
  conductor: string;
  vehiculo: string;
  metricas: RouteMetrics;
  pacientes: string[];
  color: string;
}