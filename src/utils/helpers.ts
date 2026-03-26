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