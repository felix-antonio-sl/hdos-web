import { Paciente } from '../types';
import { Badge } from './Badge';
import { calcularEdad, getConsentimientoLabel, getEstadoSesionLabel, getTipoEpisodioLabel } from '../utils/helpers';
import { sesionesActivas } from '../data/mockData';
import './PatientCard.css';

interface PatientCardProps {
  paciente: Paciente;
  onClick?: () => void;
  showSesion?: boolean;
}

export function PatientCard({ paciente, onClick, showSesion = true }: PatientCardProps) {
  const episodioActivo = paciente.episodios.find(e => e.estado === 'activo');
  const sesionActiva = showSesion ? sesionesActivas.find(s => s.pacienteId === paciente.id && (s.estado === 'activa' || s.estado === 'en_espera')) : null;
  const consentimiento = getConsentimientoLabel(paciente.consentimiento.estado);
  const edad = calcularEdad(paciente.fechaNacimiento);

  return (
    <button className="patient-card" onClick={onClick}>
      <div className="patient-avatar">
        <span>{paciente.nombre.split(' ').map(n => n[0]).slice(0, 2).join('')}</span>
      </div>
      <div className="patient-info">
        <div className="patient-header">
          <span className="patient-name">{paciente.nombre}</span>
          {sesionActiva && (
            <Badge variant={sesionActiva.estado === 'activa' ? 'success' : 'warning'}>
              {getEstadoSesionLabel(sesionActiva.estado).text}
            </Badge>
          )}
        </div>
        <div className="patient-details">
          <span className="patient-rut">{paciente.rut}</span>
          <span className="patient-separator">•</span>
          <span className="patient-age">{edad} años</span>
        </div>
        {episodioActivo && (
          <div className="patient-episodio">
            <span className="episodio-code">{episodioActivo.codigo}</span>
            <Badge variant={
              episodioActivo.tipo === 'urgencia' ? 'danger' :
              episodioActivo.tipo === 'hospitalizado' ? 'info' : 'success'
            }>
              {getTipoEpisodioLabel(episodioActivo.tipo).text}
            </Badge>
          </div>
        )}
        <div className="patient-consent" style={{ color: consentimiento.color }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {paciente.consentimiento.estado === 'otorgado' ? (
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4 12 14.01l-3-3"/>
            ) : paciente.consentimiento.estado === 'pendiente' ? (
              <><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></>
            ) : (
              <><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></>
            )}
          </svg>
          <span>{consentimiento.text}</span>
        </div>
      </div>
      <div className="patient-arrow">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="9 18 15 12 9 6"/>
        </svg>
      </div>
    </button>
  );
}