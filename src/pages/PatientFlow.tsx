import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPacienteById } from '../data/mockData';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import './PatientFlow.css';

type PatientView = 'permissions' | 'waiting' | 'session' | 'post';

export function PatientFlow() {
  const { pacienteId } = useParams<{ pacienteId: string }>();
  const navigate = useNavigate();
  const paciente = pacienteId ? getPacienteById(pacienteId) : undefined;
  
  const [view, setView] = useState<PatientView>('permissions');

  if (!paciente) {
    return (
      <div className="patient-flow error-flow">
        <div className="error-content">
          <h1>Enlace no válido</h1>
          <p>Este enlace de teleatención no es válido o ha expirado.</p>
        </div>
      </div>
    );
  }

  const handleGrantPermissions = async () => {
    setView('waiting');
    setTimeout(() => setView('session'), 3000);
  };

  const renderPermissionsView = () => (
    <div className="permissions-view">
      <div className="permissions-header">
        <div className="hospital-logo">
          <svg width="48" height="48" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="6" fill="#1a56a8"/>
            <path d="M16 6c-5.5 0-10 4.5-10 10s4.5 10 10 10 10-4.5 10-10S21.5 6 16 6z" fill="#fff"/>
            <circle cx="16" cy="16" r="3" fill="#fff"/>
          </svg>
        </div>
        <h1>HODOM Tele</h1>
        <p className="hospital-name">Hospital de San Carlos</p>
      </div>

      <div className="permissions-content">
        <div className="patient-info-card">
          <div className="patient-avatar">
            {paciente.nombre.split(' ').map(n => n[0]).slice(0, 2).join('')}
          </div>
          <div className="patient-details">
            <span className="patient-name">{paciente.nombre}</span>
            <span className="patient-rut">{paciente.rut}</span>
          </div>
        </div>

        <div className="permissions-list">
          <h2>Para unirse a la consulta, necesita:</h2>
          <div className="permission-item">
            <div className="permission-icon camera">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 10l4.553-2.276A1 1 0 0 1 21 8.618v6.764a1 1 0 0 1-1.447.894L15 14M5 18h8a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2z"/>
              </svg>
            </div>
            <div className="permission-text">
              <span className="permission-name">Cámara</span>
              <span className="permission-desc">Para que el médico pueda verle</span>
            </div>
          </div>
          <div className="permission-item">
            <div className="permission-icon microphone">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
                <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                <line x1="12" y1="19" x2="12" y2="23"/>
                <line x1="8" y1="23" x2="16" y2="23"/>
              </svg>
            </div>
            <div className="permission-text">
              <span className="permission-name">Micrófono</span>
              <span className="permission-desc">Para hablar con el médico</span>
            </div>
          </div>
        </div>

        <div className="consent-reminder">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
          <span>Ha aceptado el consentimiento informado para teleatención</span>
        </div>
      </div>

      <div className="permissions-actions">
        <Button variant="primary" fullWidth size="lg" onClick={handleGrantPermissions}>
          Permitir acceso a cámara y micrófono
        </Button>
        <Button variant="ghost" fullWidth onClick={() => navigate('/')}>
          Cancelar
        </Button>
      </div>
    </div>
  );

  const renderWaitingView = () => (
    <div className="waiting-view">
      <div className="waiting-animation">
        <div className="waiting-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12 6 12 12 16 14"/>
          </svg>
        </div>
        <h2>Esperando al médico...</h2>
        <p>Su médico se conectará en breve</p>
      </div>
    </div>
  );

  const renderSessionView = () => (
    <div className="session-view">
      <div className="session-header-patient">
        <div className="session-info-patient">
          <span className="session-title">Consulta en línea</span>
          <Badge variant="success">Conectado</Badge>
        </div>
      </div>

      <div className="video-area-patient">
        <div className="video-main-patient">
          <div className="doctor-video">
            <div className="video-avatar-doctor">
              <span>DR</span>
            </div>
            <span className="doctor-name">Dr. Andrés Montenegro</span>
          </div>
        </div>
        <div className="self-video-patient">
          <div className="self-avatar">
            {paciente.nombre.split(' ').map(n => n[0]).slice(0, 2).join('')}
          </div>
        </div>
      </div>

      <div className="session-controls-patient">
        <button className="control-btn active">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
            <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
          </svg>
        </button>
        <button className="control-btn active">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 10l4.553-2.276A1 1 0 0 1 21 8.618v6.764a1 1 0 0 1-1.447.894L15 14M5 18h8a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2z"/>
          </svg>
        </button>
        <button className="control-btn end" onClick={() => setView('post')}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3"/>
            <polygon points="7 7 7 4 17 4 17 7"/>
          </svg>
        </button>
      </div>
    </div>
  );

  const renderPostView = () => (
    <div className="post-view">
      <div className="post-content">
        <div className="success-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
        </div>
        <h2>Consulta Finalizada</h2>
        <p>Su consulta de teleatención ha terminado.</p>
        <p className="post-hint">Siga las indicaciones proporcionadas por su médico.</p>
      </div>
      <div className="post-actions">
        <Button variant="primary" fullWidth onClick={() => window.close()}>
          Cerrar
        </Button>
      </div>
    </div>
  );

  return (
    <div className="patient-flow">
      {view === 'permissions' && renderPermissionsView()}
      {view === 'waiting' && renderWaitingView()}
      {view === 'session' && renderSessionView()}
      {view === 'post' && renderPostView()}
    </div>
  );
}