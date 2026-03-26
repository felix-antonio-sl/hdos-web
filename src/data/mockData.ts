import { Paciente, Profesional, SesionTeleatencion, AlertaSistema, RouteVehicle, SolicitudIngreso, SolicitudAlta, BriefingItem, Escalamiento, Recurso, Indicador, Protocolo, Turno, RolEquipo } from '../types';

export const profesionalActual: Profesional = {
  id: 'prof-001',
  nombre: 'Dr. Andrés Montenegro Fernández',
  rut: '12.345.678-9',
  rol: 'medico',
  especialidad: 'Medicina Interna',
  servicio: 'Unidad de Paciente Crítico'
};

export const turnos: Turno[] = [
  {
    id: 'turno-001',
    profesionalId: 'prof-001',
    fecha: '26-03-2026',
    tipo: 'manana',
    horaInicio: '07:00',
    horaFin: '15:00',
    macroZona: 'urbana',
    observaciones: 'Turno regular'
  },
  {
    id: 'turno-002',
    profesionalId: 'prof-003',
    fecha: '26-03-2026',
    tipo: 'manana',
    horaInicio: '07:00',
    horaFin: '15:00',
    macroZona: 'periurbana',
    observaciones: 'Cobertura licencia'
  },
  {
    id: 'turno-003',
    profesionalId: 'prof-002',
    fecha: '26-03-2026',
    tipo: 'tarde',
    horaInicio: '15:00',
    horaFin: '23:00',
    macroZona: 'rural',
    observaciones: 'Coordinación interconsultas'
  }
];

export const rolesEquipo: RolEquipo[] = [
  {
    id: 'rol-001',
    profesional: profesionalActual,
    rol: 'medico_responsable',
    turnoActual: turnos[0],
    disponibilidad: 'en_servicio'
  },
  {
    id: 'rol-002',
    profesional: {
      id: 'prof-002',
      nombre: 'Dra. Carmen Luz Vega Silva',
      rut: '7.890.123-4',
      rol: 'medico',
      especialidad: 'Cardiología',
      servicio: 'Cardiología'
    },
    rol: 'medico_responsable',
    turnoActual: turnos[2],
    disponibilidad: 'en_servicio'
  },
  {
    id: 'rol-003',
    profesional: {
      id: 'prof-003',
      nombre: 'Enf. Roberto Carlos Mansilla',
      rut: '11.222.333-5',
      rol: 'enfermera',
      servicio: 'Urgencia'
    },
    rol: 'enfermera',
    turnoActual: turnos[1],
    disponibilidad: 'ausente'
  }
];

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

export const solicitudesIngreso: SolicitudIngreso[] = [
  {
    id: 'ing-001',
    nombrePaciente: 'Rosa María Hernández Mella',
    rutPaciente: '13.246.801-5',
    fechaSolicitud: '26-03-2026 07:30',
    tipo: 'nuevo',
    origen: 'urgencia',
    motivoConsulta: 'Descompensación diabética tipo 2',
    diagnosticoPresuntivo: 'Diabetes descompensada c/ cetoacidosis leve',
    criteriosClinicos: [
      'Paciente estable hemodinámicamente',
      'Glicemia > 250 mg/dL con cetonas positivas',
      'PH > 7.25',
      'Paciente consciente y colaborador'
    ],
    criteriosAdministrativos: [
      'RUT válido y verificable',
      'Domicilio en área de cobertura (20km)',
      'Consentimiento informado disponible',
      'Cupos disponibles: 18/20'
    ],
    scoreElegibilidad: 92,
    estado: 'aprobado',
    evaluador: 'Dr. Andrés Montenegro',
    fechaEvaluacion: '26-03-2026 08:15',
    cuposDisponibles: 18
  },
  {
    id: 'ing-002',
    nombrePaciente: 'Fernando Alejandro Sáez Muñoz',
    rutPaciente: '9.876.543-2',
    fechaSolicitud: '26-03-2026 09:00',
    tipo: 'nuevo',
    origen: 'ambulatorio',
    motivoConsulta: 'Post operatorio día 5 - apendicectomía laparoscópica',
    diagnosticoPresuntivo: 'Post quirúrgico apendicectomía',
    criteriosClinicos: [
      'Paciente estable post quirúrgico',
      'Herida operatoria sin signos de infección',
      'Tolerancia oral vigente',
      'ambu'
    ],
    criteriosExcluyentes: ['requiere curaciones diarias', 'fiebre > 38°C'],
    criteriosAdministrativos: [
      'RUT válido',
      'Domicilio rural a 35km (excede 20km)',
      'Cupos disponibles: 18/20'
    ],
    scoreElegibilidad: 65,
    estado: 'pendiente',
    observaciones: 'Pendiente evaluación de distancia - posible例外 por condición clínica',
    cuposDisponibles: 18
  },
  {
    id: 'ing-003',
    nombrePaciente: 'Gloria del Carmen Riffoatasource',
    rutPaciente: '7.654.321-0',
    fechaSolicitud: '26-03-2026 10:30',
    tipo: 'reingreso',
    origen: 'hospitalizado',
    motivoConsulta: 'Reingreso por insuficiencia cardíaca',
    diagnosticoPresuntivo: 'ICC descompensada grado III-IV NYHA',
    criteriosClinicos: [
      'Paciente con antecedente de ICC',
      'Signos de descompensación: edema, disnea paroxística noct',
      'BNP elevado > 500 pg/mL',
      'Requirió oxígeno suplementario'
    ],
    criteriosAdministrativos: [
      'RUT válido',
      'Paciente previously en programa HODOM',
      'Cupos disponibles: 18/20'
    ],
    scoreElegibilidad: 95,
    estado: 'en_evaluacion',
    evaluador: 'Dra. Carmen Luz Vega',
    cuposDisponibles: 18
  }
];

export const solicitudesAlta: SolicitudAlta[] = [
  {
    id: 'alta-001',
    pacienteId: 'pac-006',
    pacienteNombre: 'Roberto Carlos Espinoza Meza',
    rutPaciente: '10.987.654-3',
    fechaSolicitud: '26-03-2026 08:00',
    tipo: 'alta_medica',
    destino: 'domicilio',
    motivo: 'Paciente estable, cumplir criterios de alta médica',
    resumenClinico: 'IAM anterior dado alta hospitalaria día 4. Evolución favorable con tratamiento estándar. Estabilizado hemodinámicamente. Angor clase I. FEVI preservada. Sin arritmias. Educación entregada.',
    medicacionAlta: 'Enalapril 20mg c/12h, Metoprolol 50mg c/12h, Atorvastatina 40mg c/24h, Clopidogrel 75mg c/24h, AAS 100mg c/24h',
    controlesPendientes: [
      'Electrocardiograma control en 7 días',
      'Ecocardiograma en 30 días',
      'Test de esfuerzo en 45 días',
      'Control con cardiólogo en 30 días'
    ],
    estado: 'aprobada',
    evaluador: 'Dr. Andrés Montenegro',
    fechaEvaluacion: '26-03-2026 08:30'
  },
  {
    id: 'alta-002',
    pacienteId: 'pac-002',
    pacienteNombre: 'Juan Roberto Alarcón Monsalve',
    rutPaciente: '9.876.543-2',
    fechaSolicitud: '25-03-2026 14:00',
    tipo: 'alta_medica',
    destino: 'APS',
    motivo: 'Post operatorio colecistectomía laparoscópica día 7, evoluciona favorable',
    resumenClinico: 'Paciente post quirúrgico día 7 de colecistectomía laparoscópica. Herida operatoria en buen estado. Tolerancia oral completa. DEscarga tolerada. Sin complicaciones postoperatorias.',
    medicacionAlta: 'Metamizol 500mg c/8h si dolor, Omeprazol 20mg c/24h ayunas',
    controlesPendientes: [
      'Retiro de puntos en SAPA de origen en 7 días',
      'Control quirúrgico en 30 días',
      'Bioseguridad alimentaria'
    ],
    estado: 'solicitada',
    evaluador: 'Dra. Carmen Luz Vega'
  },
  {
    id: 'alta-003',
    pacienteId: 'pac-005',
    pacienteNombre: 'Ana María Quezada Tralma',
    rutPaciente: '12.345.678-0',
    fechaSolicitud: '26-03-2026 11:00',
    tipo: 'contrarreferencia',
    destino: 'APS',
    motivo: 'Paciente estable con diabetes tipo 2 controlada',
    resumenClinico: 'Diabetes tipo 2 debut 6 meses atrás. En seguimiento HODOM por complejidad geográfica. última HbA1c 7.8% (mejora desde 8.2%). Estable, educada en autocuidado.',
    medicacionAlta: 'Metformina 850mg c/12h, Glibenclamida 5mg c/24h, Dieta diabetes 1800 cal',
    controlesPendientes: [
      'Control HbA1c en 3 meses',
      'Perfil lipídico control',
      'Fondo de ojo anual',
      'EGP si corresponde'
    ],
    estado: 'en_evaluacion',
    evaluador: 'Enf. Roberto Mansilla'
  }
];

export const briefingItems: BriefingItem[] = [
  {
    id: 'brief-001',
    tipo: 'estadistica',
    categoria: 'censo',
    titulo: 'Censo Actual: 8 pacientes activos',
    descripcion: '18 cupos disponibles de 20',
    detalle: '0 ingresos pendientes, 2 en alerta, 2 telecontrol hoy',
    prioridad: 'media',
    hora: '07:00'
  },
  {
    id: 'brief-002',
    tipo: 'alerta',
    categoria: 'equipamiento',
    titulo: 'Tanques de O2 - Stock bajo',
    descripcion: 'Unidad móvil rural con inventario crítico de O2',
    detalle: 'Reponer antes del turno tarde. Contactar central de equipos.',
    prioridad: 'alta',
    hora: '06:30',
    responsable: 'Sr. Carlos Ruz'
  },
  {
    id: 'brief-003',
    tipo: 'cambio',
    categoria: 'personal',
    titulo: 'Cambio de turno noche',
    descripcion: 'Enf. María Elena Carvajal asume turno noche',
    detalle: 'Reemplaza a Enf. Roberto Mansilla (licencia médica)',
    prioridad: 'media',
    hora: '19:00',
    responsable: 'Enf. Carvajal'
  },
  {
    id: 'brief-004',
    tipo: 'recordatorio',
    categoria: 'general',
    titulo: 'Reunión equipo 15:00',
    descripcion: 'Revisión mensual indicadores y协议的',
    prioridad: 'baja',
    hora: '15:00'
  },
  {
    id: 'brief-005',
    tipo: 'informacion',
    categoria: 'rutas',
    titulo: 'Ruta periurbana desviada',
    descripcion: 'Camino a San Nicolás cortado por mantención',
    detalle: 'Usar ruta alternativa porkm 15. Agrega 20 min al recorrido.',
    prioridad: 'media',
    hora: '08:00'
  }
];

export const escalamientos: Escalamiento[] = [
  {
    id: 'esc-001',
    pacienteId: 'pac-004',
    tipo: 'clinico',
    nivel: '3',
    titulo: 'Paciente crítico sin visita asignada',
    descripcion: 'Pedro Antonio Muñoz Candia (ICC crítica) requiere visita domiciliaria urgente no asignada a ninguna unidad',
    estado: 'abierto',
    fechaCreacion: '26-03-2026 08:00',
    creador: 'Sistema',
    asignadoA: 'Dr. Andrés Montenegro',
    pacienteNombre: 'Pedro Antonio Muñoz Candia'
  },
  {
    id: 'esc-002',
    tipo: 'tecnico',
    nivel: '2',
    titulo: 'Fallo conexión videollamada',
    descripcion: 'Paciente pac-003 reporta problemas de conexión durante telecontrol',
    estado: 'resuelto',
    fechaCreacion: '26-03-2026 14:30',
    fechaActualizacion: '26-03-2026 14:45',
    creador: 'Sistema',
    resolucion: 'Reinicio de sesión exitoso. Calidad mejorada a buena.'
  },
  {
    id: 'esc-003',
    pacienteId: 'pac-008',
    tipo: 'clinico',
    nivel: '4',
    titulo: 'Urgenciaqx - abdomen agudo',
    descripcion: 'Luis Alberto Fernández Vilches con abdomen agudoqx requiere derivación urgente a nivel terciario',
    estado: 'en_proceso',
    fechaCreacion: '26-03-2026 12:30',
    creador: 'Dr. Andrés Montenegro',
    asignadoA: 'Dr. Andrés Montenegro',
    pacienteNombre: 'Luis Alberto Fernández Vilches'
  },
  {
    id: 'esc-004',
    tipo: 'logistico',
    nivel: '2',
    titulo: 'Vehículo en mantenimiento no disponible',
    descripcion: 'Unidad móvil de respaldo en mantenimiento - solo 2 unidades operativas',
    estado: 'en_proceso',
    fechaCreacion: '26-03-2026 07:00',
    creador: 'Sr. Juan Pérez',
    asignadoA: 'Administración'
  }
];

export const recursos: Recurso[] = [
  {
    id: 'rec-001',
    nombre: 'Concentrador de oxígeno portátil',
    tipo: 'equipo',
    cantidadTotal: 6,
    cantidadDisponible: 4,
    estado: 'en_uso',
    ubicacion: 'Unidades móviles',
    ultimoMantimiento: '15-02-2026',
    proximoMantimiento: '15-05-2026'
  },
  {
    id: 'rec-002',
    nombre: 'Tanques de oxígeno 10L',
    tipo: 'oxigeno',
    cantidadTotal: 20,
    cantidadDisponible: 6,
    estado: 'disponible',
    ubicacion: 'Bodega central',
    ultimoMantimiento: '20-03-2026',
    observaciones: 'Recarga pendiente - proveedor confirmado para 27-03'
  },
  {
    id: 'rec-003',
    nombre: 'Boton de emergencia',
    tipo: 'equipo',
    cantidadTotal: 8,
    cantidadDisponible: 8,
    estado: 'disponible',
    ubicacion: 'Stock',
    ultimoMantimiento: '01-03-2026',
    proximoMantimiento: '01-06-2026'
  },
  {
    id: 'rec-004',
    nombre: 'Electrocardiógrafo portátil',
    tipo: 'equipo',
    cantidadTotal: 3,
    cantidadDisponible: 1,
    estado: 'mantenimiento',
    ubicacion: 'Servicio técnico',
    ultimoMantimiento: '10-03-2026',
    observaciones: 'Calibración pendiente'
  },
  {
    id: 'rec-005',
    nombre: 'Kits de curaciones',
    tipo: 'insumo',
    cantidadTotal: 50,
    cantidadDisponible: 23,
    estado: 'disponible',
    ubicacion: 'Bodega central'
  },
  {
    id: 'rec-006',
    nombre: 'Tensiometros digitales',
    tipo: 'equipo',
    cantidadTotal: 10,
    cantidadDisponible: 7,
    estado: 'disponible',
    ubicacion: 'Unidades móviles y stock'
  },
  {
    id: 'rec-007',
    nombre: 'Metformina 850mg',
    tipo: 'medicamento',
    cantidadTotal: 200,
    cantidadDisponible: 156,
    estado: 'disponible',
    ubicacion: 'Bodega medicamentos'
  },
  {
    id: 'rec-008',
    nombre: 'Van HOD-001',
    tipo: 'vehiculo',
    cantidadTotal: 1,
    cantidadDisponible: 1,
    estado: 'disponible',
    ubicacion: 'Garaje hospital',
    ultimoMantimiento: '01-03-2026',
    proximoMantimiento: '01-04-2026'
  }
];

export const indicadores: Indicador[] = [
  {
    id: 'ind-001',
    nombre: 'Ocupación de cupos',
    categoria: 'actividad',
    descripcion: 'Porcentaje de cupos ocupados en el programa',
    valorActual: 40,
    valorAnterior: 35,
    unidad: '%',
    meta: 80,
    tendencia: 'subiendo',
    periodo: 'Marzo 2026'
  },
  {
    id: 'ind-002',
    nombre: 'Adherencia a telecontrol',
    categoria: 'calidad',
    descripcion: 'Porcentaje de telecontroles realizados vs.programados',
    valorActual: 87,
    valorAnterior: 82,
    unidad: '%',
    meta: 90,
    tendencia: 'subiendo',
    periodo: 'Marzo 2026'
  },
  {
    id: 'ind-003',
    nombre: 'Tiempo promedio de respuesta',
    categoria: 'tiempo',
    descripcion: 'Tiempo desde solicitud hasta primera atención',
    valorActual: 4.2,
    valorAnterior: 5.1,
    unidad: 'horas',
    meta: 4.0,
    tendencia: 'bajando',
    periodo: 'Marzo 2026'
  },
  {
    id: 'ind-004',
    nombre: 'Satisfacción usuaria',
    categoria: 'satisfaccion',
    descripcion: 'Puntaje promedio de satisfacción (encuesta post-atención)',
    valorActual: 4.6,
    valorAnterior: 4.3,
    unidad: '/5',
    meta: 4.5,
    tendencia: 'subiendo',
    periodo: 'Marzo 2026'
  },
  {
    id: 'ind-005',
    nombre: 'Tasa de derivaciones evitables',
    categoria: 'calidad',
    descripcion: 'Derivaciones a urg. que podrían haberse manejado en domicilio',
    valorActual: 8,
    valorAnterior: 12,
    unidad: '%',
    meta: 10,
    tendencia: 'bajando',
    periodo: 'Marzo 2026'
  },
  {
    id: 'ind-006',
    nombre: 'Visitas domiciliarias realizadas',
    categoria: 'actividad',
    descripcion: 'Total de visitas domiciliarias efectivas',
    valorActual: 156,
    unidad: 'visitas',
    tendencia: 'estable',
    periodo: 'Marzo 2026'
  },
  {
    id: 'ind-007',
    nombre: 'KMs recorrido promedio',
    categoria: 'recursos',
    descripcion: 'Kilómetros promedio por visita domiciliaria',
    valorActual: 22,
    valorAnterior: 25,
    unidad: 'km',
    meta: 20,
    tendencia: 'bajando',
    periodo: 'Marzo 2026'
  },
  {
    id: 'ind-008',
    nombre: 'Disponibilidad de equipos',
    categoria: 'recursos',
    descripcion: 'Porcentaje de equipos disponibles vs.total inventariados',
    valorActual: 78,
    valorAnterior: 85,
    unidad: '%',
    meta: 90,
    tendencia: 'bajando',
    periodo: 'Marzo 2026'
  }
];

export const protocolos: Protocolo[] = [
  {
    id: 'prot-001',
    codigo: 'HODOM-P001',
    nombre: 'Criterios de Ingreso al Programa HODOM',
    categoria: 'ingreso',
    version: '3.2',
    fechaActualizacion: '2026-01-15',
    responsable: 'Dr. Andrés Montenegro',
    descripcion: 'Criterios de elegibilidad clínica y administrativa para ingreso de pacientes al programa de hospitalización domiciliaria',
    contenido: `CRITERIOS DE INCLUSIÓN:
1. Pacientes con condiciones clínicas estables que requieran monitoreo
2. Capacidad del paciente/cuidador de participar en autocuidado
3. Domicilio con condiciones adecuadas (agua, electricidad, acceso)
4. Distancia máxima 20km o 45 min desde hospital base
5. Consentimiento informado firmado

CRITERIOS DE EXCLUSIÓN:
1. Pacientes inestables hemodinámicamente
2. Requiriendo ventilación mecánica invasiva
3. Sepsis activa no controlada
4. Patología psiquiátrica grave no estabilizada
5. Incapacidad de consentimiento sin cuidador`,
    palabrasClave: ['ingreso', 'criterios', 'elegibilidad', 'cupos', 'inclusión'],
    activo: true
  },
  {
    id: 'prot-002',
    codigo: 'HODOM-P002',
    nombre: 'Protocolo de Telecontrol',
    categoria: 'telecontrol',
    version: '2.1',
    fechaActualizacion: '2026-02-01',
    responsable: 'Dra. Carmen Luz Vega',
    descripcion: 'Procedimiento estándar para realización de telecontroles en el programa HODOM',
    contenido: `INDICACIONES PARA TELECONTROL:
1. Pacientes con seguimiento mixto o telecontrol puro
2. Controles programados de pacientes estables
3. Evaluación de síntomas agudos no urgentes
4. Revisión de exámenes y ajustes de tratamiento

EQUIPAMIENTO MÍNIMO:
- Conexión a internet estable (mín. 2 Mbps)
- Dispositivo con cámara y micrófono
- Botón de emergencia conectado
- Teléfono de backup disponible

FRECUENCIA:
- Pacientes estables: 1-2 veces por semana
- Pacientes en transición: diario
- Pacientes críticos: según indicación médica`,
    palabrasClave: ['telecontrol', 'videollamada', 'seguimiento', 'teleasistencia'],
    activo: true
  },
  {
    id: 'prot-003',
    codigo: 'HODOM-P003',
    nombre: 'Criterios de Alta y Contrarreferencia',
    categoria: 'alta',
    version: '2.0',
    fechaActualizacion: '2026-01-20',
    responsable: 'Dr. Andrés Montenegro',
    descripcion: 'Criterios para el egreso del programa y contrarreferencia a atención primaria',
    contenido: `CRITERIOS DE ALTA MÉDICA:
1. Objetivo terapéutico cumplido
2. Paciente estable sin criterios de reingreso
3. Cuidador/paciente entrenado en signos de alarma
4. Controles programados asegurados
5. Medicación ajustada y disponible

CONTRARREFERENCIA A APS:
1. Paciente con patología crónica estabilizada
2. Controles transferidos a SAPA/cesfam de origen
3. Resumen de alta completo entregado
4. Contacto con equipo de atención primaria
5. Teléfono de contacto actualizado

SEGUIMIENTO POST-ALTA:
- Llamada telefónica 48-72h post alta
- Visita domiciliaria si se requiere
- Revisión de adherencia a tratamiento`,
    palabrasClave: ['alta', 'contrarreferencia', 'egreso', 'APS', 'seguimiento'],
    activo: true
  },
  {
    id: 'prot-004',
    codigo: 'HODOM-P004',
    nombre: 'Manejo de Emergencias y Escalamiento',
    categoria: 'emergencia',
    version: '4.1',
    fechaActualizacion: '2026-03-01',
    responsable: 'Dr. Andrés Montenegro',
    descripcion: 'Niveles de escalamiento y acciones ante emergencias clínicas y logísticas',
    contenido: `NIVEL 1 - AUTOGESTIÓN:
- Paciente contacta a call center
- Orientación telefónica
- Telecontrol si corresponde

NIVEL 2 - INTERVENCIÓN REMOTA:
- Profesional de turno interviene
- Telecontrol urgente
- Ajuste de tratamiento

NIVEL 3 - VISITA DOMICILIARIA:
- Visita no programable en 24h
- Evaluación presencial
- Escalamiento si requiere más recursos

NIVEL 4 - DERIVACIÓN URGENTE:
- SAMU/determinación de derivación
- Hospitalización tradicional
- Activación protocolo de emergencia

SIGNOS DE ALARMA:
- Dolor torácico agudo
- Dificultad respiratoria severa
- Alteración de consciencia
- Fiebre > 39°C persistente
- Sangrado no controlable`,
    palabrasClave: ['emergencia', 'escalamiento', 'SAMU', 'urgencia', 'signos de alarma'],
    activo: true
  },
  {
    id: 'prot-005',
    codigo: 'HODOM-P005',
    nombre: 'Cartera de Servicios yProtocolary',
    categoria: 'protocolo_general',
    version: '1.5',
    fechaActualizacion: '2026-02-15',
    responsable: 'Dirección HODOM',
    descripcion: 'Cartera completa de servicios clínicos yprotocolary disponibles en el programa',
    contenido: `SERVICIOS CLÍNICOS:
- Hospitalización domiciliaria agudos
- Continuidad de cuidado post-alta
- Manejo de crónicos complejos
- Cuidados paliativos domiciliation
- Rehabilitación domiciliaria

PROCEDIMIENTOS:
- Telecontrol programable
- Visita domiciliaria médica
- Visita domiciliaria enfermería
- Curaciones y manejo de heridas
- Administración de medicamentos EV/SC
- Toma de muestras de laboratorio
- Electrocardiograma domiciliario
- Oxigenoterapia domiciliaria

ESPECIALIDADES SOPORTE:
- Medicina interna
- Cardiología
- Neumología
- Geriatría
- Psiquiatría
- Nutrición`,
    palabrasClave: ['servicios', 'cartera', 'procedimientos', 'especialidades'],
    activo: true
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