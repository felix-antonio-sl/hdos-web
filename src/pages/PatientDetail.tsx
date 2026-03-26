import { useParams, useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Card, CardBody, CardHeader } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { NetworkIndicator } from '../components/NetworkIndicator';
import { getPacienteById, sesionesActivas } from '../data/mockData';
import { useNetworkQuality } from '../hooks/useNetworkQuality';
import { calcularEdad, getConsentimientoLabel, getTipoEpisodioLabel, formatDateTime } from '../utils/helpers';
import './PatientDetail.css';

export function PatientDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const paciente = id ? getPacienteById(id) : undefined;
  const { networkState } = useNetworkQuality('buena');

  if (!paciente) {
    return (
      <Layout title="Paciente" showNav={true}>
        <div className="patient-error">
          <p>Paciente no encontrado</p>
          <Button onClick={() => navigate('/censo')}>Volver al Censo</Button>
        </div>
      </Layout>
    );
  }

  const episodioActivo = paciente.episodios.find(e => e.estado === 'activo');
  const sesionActiva = sesionesActivas.find(s => s.pacienteId === paciente.id && (s.estado === 'activa' || s.estado === 'en_espera'));
  const consentimiento = getConsentimientoLabel(paciente.consentimiento.estado);
  const edad = calcularEdad(paciente.fechaNacimiento);

  const handleIniciarTeleatencion = () => {
    navigate(`/telecontrol/sesion/${paciente.id}`);
  };

  return (
    <Layout title="Detalle del Paciente" showNav={true}>
      <div className="patient-detail">
        <Card className="patient-header-card">
          <CardBody>
            <div className="patient-header-content">
              <div className="patient-avatar-large">
                {paciente.nombre.split(' ').map(n => n[0]).slice(0, 2).join('')}
              </div>
              <div className="patient-header-info">
                <h2 className="patient-name">{paciente.nombre}</h2>
                <div className="patient-meta">
                  <span className="patient-rut">{paciente.rut}</span>
                  <span className="separator">•</span>
                  <span className="patient-age">{edad} años</span>
                  <span className="separator">•</span>
                  <span className="patient-birth">{paciente.fechaNacimiento}</span>
                </div>
                <div className="patient-consent" style={{ color: consentimiento.color }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
            </div>
          </CardBody>
        </Card>

        {episodioActivo && (
          <Card className="episode-card">
            <CardHeader>
              <span>Episodio HODOM</span>
              <Badge variant={
                episodioActivo.tipo === 'urgencia' ? 'danger' :
                episodioActivo.tipo === 'hospitalizado' ? 'info' : 'success'
              }>
                {getTipoEpisodioLabel(episodioActivo.tipo).text}
              </Badge>
            </CardHeader>
            <CardBody>
              <div className="episode-details">
                <div className="episode-row">
                  <span className="episode-label">Código</span>
                  <span className="episode-value mono">{episodioActivo.codigo}</span>
                </div>
                <div className="episode-row">
                  <span className="episode-label">Fecha Ingreso</span>
                  <span className="episode-value">{formatDateTime(episodioActivo.fechaIngreso)}</span>
                </div>
                <div className="episode-row">
                  <span className="episode-label">Motivo Consulta</span>
                  <span className="episode-value">{episodioActivo.motivoConsulta}</span>
                </div>
              </div>
            </CardBody>
          </Card>
        )}

        {paciente.consentimiento.estado === 'otorgado' && (
          <Card className="consent-card">
            <CardHeader>
              <span>Consentimiento Digital</span>
            </CardHeader>
            <CardBody>
              <div className="consent-details">
                <div className="consent-row">
                  <span className="consent-label">Estado</span>
                  <Badge variant="success">Otorgado</Badge>
                </div>
                <div className="consent-row">
                  <span className="consent-label">Fecha Solicitud</span>
                  <span className="consent-value">{formatDateTime(paciente.consentimiento.fechaSolicitud)}</span>
                </div>
                <div className="consent-row">
                  <span className="consent-label">Fecha Respuesta</span>
                  <span className="consent-value">{formatDateTime(paciente.consentimiento.fechaRespuesta || '-')}</span>
                </div>
                <div className="consent-row">
                  <span className="consent-label">Método</span>
                  <span className="consent-value">{paciente.consentimiento.metodo}</span>
                </div>
                <div className="consent-version">
                  <span>Versión del formulario: {paciente.consentimiento.versiones[0]?.version}</span>
                </div>
              </div>
            </CardBody>
          </Card>
        )}

        <Card className="connection-card">
          <CardHeader>
            <span>Estado de Conexión</span>
          </CardHeader>
          <CardBody>
            <div className="connection-status">
              <NetworkIndicator 
                quality={networkState.quality} 
                latency={networkState.latency}
                showDetails
              />
              <p className="connection-hint">
                La calidad de conexión simulada es buena para demostración
              </p>
            </div>
          </CardBody>
        </Card>

        <div className="patient-actions">
          {sesionActiva ? (
            <Button 
              variant="primary" 
              fullWidth
              size="lg"
              onClick={handleIniciarTeleatencion}
            >
              {sesionActiva.estado === 'activa' ? 'Unirse a Sesión Activa' : 'Continuar Teleatención'}
            </Button>
          ) : (
            <Button 
              variant="primary" 
              fullWidth
              size="lg"
              disabled={paciente.consentimiento.estado !== 'otorgado'}
              onClick={handleIniciarTeleatencion}
            >
              Iniciar Teleatención
            </Button>
          )}
          <Button 
            variant="outline" 
            fullWidth
            onClick={() => navigate('/censo')}
          >
            Volver al Censo
          </Button>
        </div>
      </div>
    </Layout>
  );
}