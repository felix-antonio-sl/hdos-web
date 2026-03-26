export interface Paciente {
  id: string;
  nombre: string;
  rut: string;
  fechaNacimiento: string;
  episodios: Episodio[];
  consentimiento: Consentimiento;
}

export interface Episodio {
  id: string;
  codigo: string;
  fechaIngreso: string;
  tipo: 'urgencia' | 'hospitalizado' | 'ambulatorio';
  estado: 'activo' | 'alta' | 'derivado';
  motivoConsulta: string;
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