export function formatDate(dateStr: string): string {
  const [day, month, year] = dateStr.split('-');
  const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  return `${parseInt(day)} ${months[parseInt(month) - 1]} ${year}`;
}

export function formatDateTime(dateStr: string): string {
  const [date, time] = dateStr.split(' ');
  if (!time) return formatDate(date);
  return `${formatDate(date)} ${time}`;
}

export function formatTime(dateStr: string): string {
  const parts = dateStr.split(' ');
  return parts[1] || parts[0];
}

export function calcularEdad(fechaNacimiento: string): number {
  const [day, month, year] = fechaNacimiento.split('-').map(Number);
  const birthDate = new Date(year, month - 1, day);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
}

export function getConsentimientoLabel(estado: string): { text: string; color: string } {
  switch (estado) {
    case 'otorgado':
      return { text: 'Consentimiento Otorgado', color: 'var(--success)' };
    case 'pendiente':
      return { text: 'Pendiente de Consentimiento', color: 'var(--warning)' };
    case 'rechazado':
      return { text: 'Consentimiento Rechazado', color: 'var(--danger)' };
    case 'revocado':
      return { text: 'Consentimiento Revocado', color: 'var(--danger)' };
    default:
      return { text: 'Desconocido', color: 'var(--text-muted)' };
  }
}

export function getEstadoSesionLabel(estado: string): { text: string; color: string; bgColor: string } {
  switch (estado) {
    case 'programada':
      return { text: 'Programada', color: 'var(--info)', bgColor: 'rgba(14, 165, 233, 0.1)' };
    case 'en_espera':
      return { text: 'En Espera', color: 'var(--warning)', bgColor: 'rgba(245, 158, 11, 0.1)' };
    case 'activa':
      return { text: 'En Sesión', color: 'var(--success)', bgColor: 'rgba(34, 197, 94, 0.1)' };
    case 'finalizada':
      return { text: 'Finalizada', color: 'var(--text-secondary)', bgColor: 'rgba(148, 163, 184, 0.1)' };
    case 'cancelada':
      return { text: 'Cancelada', color: 'var(--danger)', bgColor: 'rgba(220, 38, 38, 0.1)' };
    default:
      return { text: 'Desconocido', color: 'var(--text-muted)', bgColor: 'rgba(148, 163, 184, 0.1)' };
  }
}

export function getTipoEpisodioLabel(tipo: string): { text: string; color: string } {
  switch (tipo) {
    case 'urgencia':
      return { text: 'Urgencia', color: 'var(--danger)' };
    case 'hospitalizado':
      return { text: 'Hospitalizado', color: 'var(--primary)' };
    case 'ambulatorio':
      return { text: 'Ambulatorio', color: 'var(--secondary)' };
    default:
      return { text: tipo, color: 'var(--text-muted)' };
  }
}

export function classNames(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function getBoardStageLabel(stage: string): { text: string; color: string; bgColor: string } {
  switch (stage) {
    case 'ingreso_pendiente':
      return { text: 'Ingreso Pendiente', color: '#94a3b8', bgColor: 'rgba(148, 163, 184, 0.15)' };
    case 'estable':
      return { text: 'Estables', color: '#059669', bgColor: 'rgba(5, 150, 105, 0.15)' };
    case 'en_alerta':
      return { text: 'En Alerta', color: '#dc2626', bgColor: 'rgba(220, 38, 38, 0.15)' };
    case 'telecontrol_hoy':
      return { text: 'Telecontrol Hoy', color: '#1a56a8', bgColor: 'rgba(26, 86, 168, 0.15)' };
    case 'alta_probable':
      return { text: 'Alta Probable', color: '#d97706', bgColor: 'rgba(217, 119, 6, 0.15)' };
    default:
      return { text: stage, color: '#64748b', bgColor: 'rgba(100, 116, 139, 0.15)' };
  }
}

export function getRiesgoLabel(riesgo: string): { text: string; color: string } {
  switch (riesgo) {
    case 'bajo':
      return { text: 'Riesgo Bajo', color: 'var(--success)' };
    case 'medio':
      return { text: 'Riesgo Medio', color: 'var(--warning)' };
    case 'alto':
      return { text: 'Riesgo Alto', color: 'var(--accent)' };
    case 'critico':
      return { text: 'Riesgo Crítico', color: 'var(--danger)' };
    default:
      return { text: 'Sin clasificar', color: 'var(--text-muted)' };
  }
}

export function getModalidadLabel(modalidad: string): { text: string; color: string } {
  switch (modalidad) {
    case 'presencial':
      return { text: 'Presencial', color: 'var(--primary)' };
    case 'telecontrol':
      return { text: 'Telecontrol', color: 'var(--info)' };
    case 'mixto':
      return { text: 'Mixto', color: 'var(--secondary)' };
    default:
      return { text: modalidad, color: 'var(--text-muted)' };
  }
}

export function getUrgenciaLabel(urgencia: string): { text: string; color: string } {
  switch (urgencia) {
    case 'programada':
      return { text: 'Programada', color: 'var(--info)' };
    case 'urgente':
      return { text: 'Urgente', color: 'var(--danger)' };
    case 'diferible':
      return { text: 'Diferible', color: 'var(--text-muted)' };
    default:
      return { text: urgencia, color: 'var(--text-muted)' };
  }
}

export function getMacroZonaLabel(zona: string): { text: string; color: string } {
  switch (zona) {
    case 'urbana':
      return { text: 'Urbana', color: '#1a56a8' };
    case 'periurbana':
      return { text: 'Periurbana', color: '#059669' };
    case 'rural':
      return { text: 'Rural', color: '#d97706' };
    default:
      return { text: zona, color: 'var(--text-muted)' };
  }
}