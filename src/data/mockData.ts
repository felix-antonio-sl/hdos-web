import { Paciente, Profesional, SesionTeleatencion, AlertaSistema } from '../types';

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
        motivoConsulta: 'Infección respiratoria baja, sospecha neumonía'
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
    }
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
        motivoConsulta: 'Control post operatorio colecistectomía'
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
    }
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
        motivoConsulta: 'Cefalea intensa, hipertensión'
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
    }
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
        motivoConsulta: 'Insuficiencia cardíaca descompensada'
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
    }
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
        motivoConsulta: 'Control diabetes tipo 2'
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
    }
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