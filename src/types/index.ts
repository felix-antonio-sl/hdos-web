export type BoardStage = 'ingreso_pendiente' | 'estable' | 'en_alerta' | 'telecontrol_hoy' | 'alta_probable';
export type ModalidadSeguimiento = 'presencial' | 'telecontrol' | 'mixto';
export type RiesgoLevel = 'bajo' | 'medio' | 'alto' | 'critico';
export type MacroZona = 'urbana' | 'periurbana' | 'rural';
export type TipoTurno = 'manana' | 'tarde' | 'noche' | ' cuarto';
export type EstadoIngreso = 'pendiente' | 'en_evaluacion' | 'aprobado' | 'rechazado';
export type EstadoAlta = 'solicitada' | 'en_evaluacion' | 'aprobada' | 'contrarreferida';
export type NivelEscalamiento = '1' | '2' | '3' | '4';
export type TipoEscalamiento = 'clinico' | 'logistico' | 'tecnico' | 'administrativo';
export type EstadoEscalamiento = 'abierto' | 'en_proceso' | 'resuelto' | 'cerrado';
export type TipoRecurso = 'equipo' | 'insumo' | 'vehiculo' | 'oxigeno' | 'medicamento';
export type EstadoRecurso = 'disponible' | 'en_uso' | 'mantenimiento' | 'agotado';
export type CategoriaProtocolo = 'ingreso' | 'telecontrol' | 'alta' | 'emergencia' | 'protocolo_general';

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

export interface Turno {
  id: string;
  profesionalId: string;
  fecha: string;
  tipo: TipoTurno;
  horaInicio: string;
  horaFin: string;
  macroZona?: MacroZona;
  observaciones?: string;
}

export interface RolEquipo {
  id: string;
  profesional: Profesional;
  rol: 'medico_responsable' | 'enfermera' | 'regulador' | 'conductor' | 'tecnico';
  turnoActual?: Turno;
  disponibilidad: 'disponible' | 'en_servicio' | 'descanso' | 'ausente';
}

export interface SolicitudIngreso {
  id: string;
  pacienteId?: string;
  nombrePaciente: string;
  rutPaciente: string;
  fechaSolicitud: string;
  tipo: 'nuevo' | 'reingreso' | 'transferencia';
  origen: 'urgencia' | 'ambulatorio' | 'hospitalizado' | 'derivacion';
  motivoConsulta: string;
  diagnosticoPresuntivo: string;
  criteriosClinicos: string[];
  criteriosExcluyentes?: string[];
  criteriosAdministrativos: string[];
  scoreElegibilidad: number;
  estado: EstadoIngreso;
  evaluador?: string;
  fechaEvaluacion?: string;
  observaciones?: string;
  cuposDisponibles: number;
}

export interface SolicitudAlta {
  id: string;
  pacienteId: string;
  pacienteNombre: string;
  rutPaciente: string;
  fechaSolicitud: string;
  tipo: 'alta_medica' | 'alta_voluntaria' | 'contrarreferencia' | 'derivacion';
  destino: 'domicilio' | 'APS' | 'nivel_secundario' | 'nivel_terciario';
  motivo: string;
  resumenClinico: string;
  medicacionAlta?: string;
  controlesPendientes: string[];
  estado: EstadoAlta;
  evaluador?: string;
  fechaEvaluacion?: string;
  observaciones?: string;
}

export interface BriefingItem {
  id: string;
  tipo: 'alerta' | 'cambio' | 'informacion' | 'recordatorio' | 'estadistica';
  categoria: 'censo' | 'rutas' | 'telecontrol' | 'equipamiento' | 'personal' | 'general';
  titulo: string;
  descripcion: string;
  detalle?: string;
  prioridad: 'alta' | 'media' | 'baja';
  hora?: string;
  responsable?: string;
}

export interface Escalamiento {
  id: string;
  pacienteId?: string;
  tipo: TipoEscalamiento;
  nivel: NivelEscalamiento;
  titulo: string;
  descripcion: string;
  estado: EstadoEscalamiento;
  fechaCreacion: string;
  fechaActualizacion?: string;
  creador: string;
  asignadoA?: string;
  resolucion?: string;
  pacienteNombre?: string;
}

export interface Recurso {
  id: string;
  nombre: string;
  tipo: TipoRecurso;
  cantidadTotal: number;
  cantidadDisponible: number;
  estado: EstadoRecurso;
  ubicacion?: string;
  ultimoMantimiento?: string;
  proximoMantimiento?: string;
  observaciones?: string;
}

export interface Indicador {
  id: string;
  nombre: string;
  categoria: 'actividad' | 'calidad' | 'tiempo' | 'recursos' | 'satisfaccion';
  descripcion: string;
  valorActual: number;
  valorAnterior?: number;
  unidad: string;
  meta?: number;
  tendencia: 'subiendo' | 'bajando' | 'estable';
  periodo: string;
  color?: string;
}

export interface Protocolo {
  id: string;
  codigo: string;
  nombre: string;
  categoria: CategoriaProtocolo;
  version: string;
  fechaActualizacion: string;
  responsable: string;
  descripcion: string;
  contenido: string;
  palabrasClave: string[];
  activo: boolean;
}