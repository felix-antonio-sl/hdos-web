import { Paciente, Profesional, SesionTeleatencion, AlertaSistema, RouteVehicle } from '../types';

export const profesionalActual: Profesional = {
  id: 'prof-001',
  nombre: 'Dr. Andrés Montenegro Fernández',
  rut: '12.345.678-9',
  rol: 'medico',
  especialidad: 'Medicina Interna',
  servicio: 'Unidad de Paciente Crítico'
};

export const profesionales: Profesional[] = [
  profesionalActual,
  {
    id: 'prof-002',
    nombre: 'Dra. Carmen Luz Vega Silva',
    rut: '7.890.123-4',
    rol: 'medico',
    especialidad: 'Cardiología',
    servicio: 'Cardiología'
  },
  {
    id: 'prof-003',
    nombre: 'Enf. Roberto Carlos Mansilla',
    rut: '11.222.333-5',
    rol: 'enfermera',
    servicio: 'Urgencia'
  }
];

export const localidades: string[] = [
  'San Carlos',
  'San Nicolás',
  'Ñiquén',
  'San Gregorio',
  'Cachapoal',
  'San Fabián',
  'Coihueco',
  'Chillán',
  'Bulnes',
  'Quillón',
  'Pemuco',
  'Yungay'
];

export const pacientes: Paciente[] = [
  {
    id: 'pac-001',
    nombre: 'María Elena Gutiérrez Soto',
    rut: '15.432.789-1',
    fechaNacimiento: '15-08-1958',
    episodios: [
      {
        id: 'ep-001',
        codigo: 'HOD-2024-08912',
        fechaIngreso: '25-03-2026',
        tipo: 'hospitalizado',
        estado: 'activo',
        motivoConsulta: 'Infección respiratoria baja, sospecha neumonía',
        diagnostico: 'Neumonía adquirida en comunidad'
      }
    ],
    consentimiento: {
      id: 'cons-001',
      estado: 'otorgado',
      fechaSolicitud: '25-03-2026 08:30',
      fechaRespuesta: '25-03-2026 09:15',
      metodo: 'digital',
      versiones: [
        { version: '2.1', fecha: '2026-01-15', aceptada: true }
      ]
    },
    domicilio: {
      direccion: 'Aldunate 542',
      localidad: 'San Carlos',
      coordenadas: { lat: -36.4248, lng: -71.9581 }
    },
    telefono: '+56 9 1234 5678',
    diagnosticoResumido: 'NAC',
    riesgo: 'medio',
    modalidadSeguimiento: 'mixto',
    profesionalResponsable: 'Dr. Andrés Montenegro',
    ultimaAtencion: '26-03-2026 08:00',
    nextAction: 'Telecontrol 14:00',
    boardStage: 'telecontrol_hoy',
    routeAssignment: { macroZona: 'urbana', orden: 1, assigned: true },
    urgencia: 'programada',
    timeWindow: { inicio: '14:00', fin: '16:00' }
  },
  {
    id: 'pac-002',
    nombre: 'Juan Roberto Alarcón Monsalve',
    rut: '9.876.543-2',
    fechaNacimiento: '22-11-1972',
    episodios: [
      {
        id: 'ep-002',
        codigo: 'HOD-2024-08745',
        fechaIngreso: '24-03-2026',
        tipo: 'ambulatorio',
        estado: 'activo',
        motivoConsulta: 'Control post operatorio colecistectomía',
        diagnostico: 'Post quirúrgico colecistectomía laparoscópica'
      }
    ],
    consentimiento: {
      id: 'cons-002',
      estado: 'pendiente',
      fechaSolicitud: '26-03-2026 10:00',
      metodo: 'digital',
      versiones: [
        { version: '2.1', fecha: '2026-01-15', aceptada: false }
      ]
    },
    domicilio: {
      direccion: 'Arturo Prat 1234',
      localidad: 'San Carlos',
      coordenadas: { lat: -36.4280, lng: -71.9550 }
    },
    telefono: '+56 9 2345 6789',
    diagnosticoResumido: 'PQ Colecistectomía',
    riesgo: 'bajo',
    modalidadSeguimiento: 'presencial',
    profesionalResponsable: 'Dra. Carmen Luz Vega',
    ultimaAtencion: '24-03-2026 10:30',
    nextAction: 'Retiro puntos 02-04',
    boardStage: 'ingreso_pendiente',
    routeAssignment: { macroZona: 'urbana', orden: 2, assigned: false },
    urgencia: 'diferible',
    timeWindow: { inicio: '09:00', fin: '12:00' }
  },
  {
    id: 'pac-003',
    nombre: 'Sofía del Pilar Ñancucheo Levio',
    rut: '18.765.432-8',
    fechaNacimiento: '03-05-1990',
    episodios: [
      {
        id: 'ep-003',
        codigo: 'HOD-2024-09102',
        fechaIngreso: '26-03-2026',
        tipo: 'urgencia',
        estado: 'activo',
        motivoConsulta: 'Cefalea intensa, hipertensión',
        diagnostico: 'Crisis hipertensiva'
      }
    ],
    consentimiento: {
      id: 'cons-003',
      estado: 'otorgado',
      fechaSolicitud: '26-03-2026 11:20',
      fechaRespuesta: '26-03-2026 11:25',
      metodo: 'telefonico',
      versiones: [
        { version: '2.1', fecha: '2026-01-15', aceptada: true }
      ]
    },
    domicilio: {
      direccion: 'Camino a Ñiquén Km 15',
      localidad: 'Ñiquén',
      coordenadas: { lat: -36.5200, lng: -71.8500 }
    },
    telefono: '+56 9 3456 7890',
    diagnosticoResumido: 'Crisis HTA',
    riesgo: 'alto',
    modalidadSeguimiento: 'telecontrol',
    profesionalResponsable: 'Dr. Andrés Montenegro',
    ultimaAtencion: '26-03-2026 11:25',
    nextAction: 'Control PA 18:00',
    boardStage: 'en_alerta',
    routeAssignment: { macroZona: 'rural', orden: 1, assigned: true },
    urgencia: 'urgente',
    timeWindow: { inicio: '17:00', fin: '19:00' }
  },
  {
    id: 'pac-004',
    nombre: 'Pedro Antonio Muñoz Candia',
    rut: '6.543.210-7',
    fechaNacimiento: '30-12-1945',
    episodios: [
      {
        id: 'ep-004',
        codigo: 'HOD-2024-08567',
        fechaIngreso: '23-03-2026',
        tipo: 'hospitalizado',
        estado: 'activo',
        motivoConsulta: 'Insuficiencia cardíaca descompensada',
        diagnostico: 'ICC B III NYHA'
      }
    ],
    consentimiento: {
      id: 'cons-004',
      estado: 'rechazado',
      fechaSolicitud: '23-03-2026 14:00',
      fechaRespuesta: '23-03-2026 14:30',
      metodo: 'presencial',
      versiones: [
        { version: '2.1', fecha: '2026-01-15', aceptada: false }
      ]
    },
    domicilio: {
      direccion: 'Los Aromos 890',
      localidad: 'San Nicolás',
      coordenadas: { lat: -36.4800, lng: -71.9000 }
    },
    telefono: '+56 9 4567 8901',
    diagnosticoResumido: 'ICC',
    riesgo: 'critico',
    modalidadSeguimiento: 'presencial',
    profesionalResponsable: 'Dr. Andrés Montenegro',
    ultimaAtencion: '26-03-2026 06:00',
    nextAction: 'Visita病床 10:00',
    boardStage: 'en_alerta',
    routeAssignment: { macroZona: 'periurbana', orden: 1, assigned: false },
    urgencia: 'urgente',
    timeWindow: { inicio: '10:00', fin: '11:00' }
  },
  {
    id: 'pac-005',
    nombre: 'Ana María Quezada Tralma',
    rut: '12.345.678-0',
    fechaNacimiento: '18-07-1985',
    episodios: [
      {
        id: 'ep-005',
        codigo: 'HOD-2024-09001',
        fechaIngreso: '26-03-2026',
        tipo: 'ambulatorio',
        estado: 'activo',
        motivoConsulta: 'Control diabetes tipo 2',
        diagnostico: 'DM2 c/ HbA1c 8.2%'
      }
    ],
    consentimiento: {
      id: 'cons-005',
      estado: 'otorgado',
      fechaSolicitud: '26-03-2026 09:00',
      fechaRespuesta: '26-03-2026 09:05',
      metodo: 'digital',
      versiones: [
        { version: '2.1', fecha: '2026-01-15', aceptada: true }
      ]
    },
    domicilio: {
      direccion: 'Sector El Olivar',
      localidad: 'Cachapoal',
      coordenadas: { lat: -36.5500, lng: -71.7500 }
    },
    telefono: '+56 9 5678 9012',
    diagnosticoResumido: 'DM2',
    riesgo: 'medio',
    modalidadSeguimiento: 'telecontrol',
    profesionalResponsable: 'Enf. Roberto Mansilla',
    ultimaAtencion: '20-03-2026 15:00',
    nextAction: 'Telecontrol labs',
    boardStage: 'estable',
    routeAssignment: { macroZona: 'rural', orden: 2, assigned: true },
    urgencia: 'programada',
    timeWindow: { inicio: '14:00', fin: '17:00' }
  },
  {
    id: 'pac-006',
    nombre: 'Roberto Carlos Espinoza Meza',
    rut: '10.987.654-3',
    fechaNacimiento: '14-03-1968',
    episodios: [
      {
        id: 'ep-006',
        codigo: 'HOD-2024-08888',
        fechaIngreso: '25-03-2026',
        tipo: 'ambulatorio',
        estado: 'activo',
        motivoConsulta: 'Control post IAM',
        diagnostico: 'IAM anterior dado alta'
      }
    ],
    consentimiento: {
      id: 'cons-006',
      estado: 'otorgado',
      fechaSolicitud: '25-03-2026 08:00',
      fechaRespuesta: '25-03-2026 08:10',
      metodo: 'digital',
      versiones: [
        { version: '2.1', fecha: '2026-01-15', aceptada: true }
      ]
    },
    domicilio: {
      direccion: 'Bernardo O\'Higgins 2345',
      localidad: 'San Carlos',
      coordenadas: { lat: -36.4220, lng: -71.9600 }
    },
    telefono: '+56 9 6789 0123',
    diagnosticoResumido: 'Post IAM',
    riesgo: 'medio',
    modalidadSeguimiento: 'mixto',
    profesionalResponsable: 'Dra. Carmen Luz Vega',
    ultimaAtencion: '25-03-2026 11:00',
    nextAction: 'Ecocardiograma 28-03',
    boardStage: 'alta_probable',
    routeAssignment: { macroZona: 'urbana', orden: 3, assigned: false },
    urgencia: 'programada',
    timeWindow: { inicio: '08:00', fin: '10:00' }
  },
  {
    id: 'pac-007',
    nombre: 'Carmen Gloria Jara Aguilar',
    rut: '8.765.432-1',
    fechaNacimiento: '28-09-1955',
    episodios: [
      {
        id: 'ep-007',
        codigo: 'HOD-2024-09023',
        fechaIngreso: '26-03-2026',
        tipo: 'hospitalizado',
        estado: 'activo',
        motivoConsulta: 'EPOC reagudizado',
        diagnostico: 'EPOC GOLD D'
      }
    ],
    consentimiento: {
      id: 'cons-007',
      estado: 'otorgado',
      fechaSolicitud: '26-03-2026 07:00',
      fechaRespuesta: '26-03-2026 07:15',
      metodo: 'presencial',
      versiones: [
        { version: '2.1', fecha: '2026-01-15', aceptada: true }
      ]
    },
    domicilio: {
      direccion: 'Pasaje Los Quillayes s/n',
      localidad: 'San Carlos',
      coordenadas: { lat: -36.4300, lng: -71.9520 }
    },
    telefono: '+56 9 7890 1234',
    diagnosticoResumido: 'EPOC',
    riesgo: 'alto',
    modalidadSeguimiento: 'presencial',
    profesionalResponsable: 'Dr. Andrés Montenegro',
    ultimaAtencion: '26-03-2026 08:30',
    nextAction: 'Gasometría control',
    boardStage: 'estable',
    routeAssignment: { macroZona: 'urbana', orden: 4, assigned: false },
    urgencia: 'programada',
    timeWindow: { inicio: '11:00', fin: '13:00' }
  },
  {
    id: 'pac-008',
    nombre: 'Luis Alberto Fernández Vilches',
    rut: '14.321.098-5',
    fechaNacimiento: '07-06-1978',
    episodios: [
      {
        id: 'ep-008',
        codigo: 'HOD-2024-09045',
        fechaIngreso: '26-03-2026',
        tipo: 'urgencia',
        estado: 'activo',
        motivoConsulta: 'Dolor abdominal agudo',
        diagnostico: 'Abdomen agudo qx probable'
      }
    ],
    consentimiento: {
      id: 'cons-008',
      estado: 'otorgado',
      fechaSolicitud: '26-03-2026 12:00',
      fechaRespuesta: '26-03-2026 12:05',
      metodo: 'telefonico',
      versiones: [
        { version: '2.1', fecha: '2026-01-15', aceptada: true }
      ]
    },
    domicilio: {
      direccion: 'Camino a San Fabián',
      localidad: 'San Fabián',
      coordenadas: { lat: -36.6200, lng: -71.5500 }
    },
    telefono: '+56 9 8901 2345',
    diagnosticoResumido: 'Abdomen agudo',
    riesgo: 'critico',
    modalidadSeguimiento: 'presencial',
    profesionalResponsable: 'Dr. Andrés Montenegro',
    ultimaAtencion: '26-03-2026 12:10',
    nextAction: 'Interconsulta QX urgente',
    boardStage: 'en_alerta',
    routeAssignment: { macroZona: 'rural', orden: 3, assigned: true },
    urgencia: 'urgente',
    timeWindow: { inicio: '13:00', fin: '14:00' }
  }
];

export const sesionesActivas: SesionTeleatencion[] = [
  {
    id: 'ses-001',
    episodioId: 'ep-001',
    pacienteId: 'pac-001',
    profesionalId: 'prof-001',
    tipo: 'paciente',
    estado: 'en_espera',
    fechaProgramada: '26-03-2026 14:00',
    calidadVideo: 'buena',
    calidadAudio: 'excelente',
    notas: [
      {
        id: 'nota-001',
        timestamp: '26-03-2026 13:45',
        autor: 'Dr. Andrés Montenegro Fernández',
        tipo: 'nota',
        contenido: 'Paciente estable, preparada para teleatención'
      }
    ]
  },
  {
    id: 'ses-002',
    episodioId: 'ep-003',
    pacienteId: 'pac-003',
    profesionalId: 'prof-001',
    tipo: 'paciente',
    estado: 'activa',
    fechaProgramada: '26-03-2026 15:00',
    fechaInicio: '26-03-2026 15:02',
    calidadVideo: 'excelente',
    calidadAudio: 'buena',
    notas: [
      {
        id: 'nota-002',
        timestamp: '26-03-2026 15:02',
        autor: 'Sistema',
        tipo: 'alerta',
        contenido: 'Sesión iniciada automáticamente'
      }
    ]
  }
];

export const alertas: AlertaSistema[] = [
  {
    id: 'alert-001',
    tipo: 'warning',
    titulo: 'Consentimiento Pendiente',
    mensaje: 'Juan Roberto Alarcón Monsalve aún no ha completado el consentimiento digital',
    timestamp: '26-03-2026 11:30',
    leida: false
  },
  {
    id: 'alert-002',
    tipo: 'info',
    titulo: 'Nueva Solicitud Interconsulta',
    mensaje: 'Dra. Carmen Luz Vega solicita interconsulta para paciente en UCI',
    timestamp: '26-03-2026 10:15',
    leida: true
  },
  {
    id: 'alert-003',
    tipo: 'success',
    titulo: 'Sesión Completada',
    mensaje: 'Teleatención con Ana María Quezada finalizada exitosamente',
    timestamp: '26-03-2026 09:45',
    leida: true
  },
  {
    id: 'alert-004',
    tipo: 'error',
    titulo: 'Paciente en Alerta Crítica',
    mensaje: 'Luis Alberto Fernández Vilches requiere intervenciónqx urgente',
    timestamp: '26-03-2026 12:30',
    leida: false
  },
  {
    id: 'alert-005',
    tipo: 'warning',
    titulo: 'Ruta sin asignar',
    mensaje: 'Pedro Antonio Muñoz requiere visita domiciliaria no asignada',
    timestamp: '26-03-2026 08:00',
    leida: false
  }
];

export const routeVehicles: RouteVehicle[] = [
  {
    id: 'route-001',
    nombre: 'Unidad Móvil 1',
    macroZona: 'urbana',
    conductor: 'Sr. Juan Pérez',
    vehiculo: 'Van HOD-001',
    color: '#1a56a8',
    metricas: {
      visitasEstimadas: 4,
      kmRecorrido: 18,
      duracionMinutos: 180,
      urgenciaLoad: 1,
      timeWindow: { inicio: '08:00', fin: '16:00' }
    },
    pacientes: ['pac-001', 'pac-002', 'pac-006', 'pac-007']
  },
  {
    id: 'route-002',
    nombre: 'Unidad Móvil 2',
    macroZona: 'periurbana',
    conductor: 'Sr. Mario Soto',
    vehiculo: 'SUV HOD-002',
    color: '#059669',
    metricas: {
      visitasEstimadas: 2,
      kmRecorrido: 45,
      duracionMinutos: 240,
      urgenciaLoad: 2,
      timeWindow: { inicio: '08:00', fin: '17:00' }
    },
    pacientes: ['pac-004']
  },
  {
    id: 'route-003',
    nombre: 'Unidad Móvil 3',
    macroZona: 'rural',
    conductor: 'Sr. Carlos Ruz',
    vehiculo: 'Camión HOD-003',
    color: '#d97706',
    metricas: {
      visitasEstimadas: 3,
      kmRecorrido: 85,
      duracionMinutos: 300,
      urgenciaLoad: 2,
      timeWindow: { inicio: '07:00', fin: '18:00' }
    },
    pacientes: ['pac-003', 'pac-005', 'pac-008']
  }
];

export function getPacienteById(id: string): Paciente | undefined {
  return pacientes.find(p => p.id === id);
}

export function getSesionById(id: string): SesionTeleatencion | undefined {
  return sesionesActivas.find(s => s.id === id);
}

export function getEpisodioById(episodioId: string): { paciente: Paciente; episodio: Paciente['episodios'][0] } | undefined {
  for (const paciente of pacientes) {
    const episodio = paciente.episodios.find(e => e.id === episodioId);
    if (episodio) {
      return { paciente, episodio };
    }
  }
  return undefined;
}

export function formatRUT(rut: string): string {
  return rut;
}