import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Card, CardBody } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { PatientCard } from '../components/PatientCard';
import { sesionesActivas, pacientes, profesionalActual } from '../data/mockData';
import './Telecontrol.css';

export function Telecontrol() {
  const navigate = useNavigate();

  const sesionesEnEspera = sesionesActivas.filter(s => s.estado === 'en_espera');
  const sesionesActivasList = sesionesActivas.filter(s => s.estado === 'activa');

  const handleIniciarSesion = (pacienteId: string) => {
    navigate(`/telecontrol/sesion/${pacienteId}`);
  };

  return (
    <Layout title="Telecontrol" showNav={true}>
      <div className="telecontrol">
        <Card className="telecontrol-header-card">
          <CardBody>
            <div className="telecontrol-hero">
              <div className="hero-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M15 10l4.553-2.276A1 1 0 0 1 21 8.618v6.764a1 1 0 0 1-1.447.894L15 14M5 18h8a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2z"/>
                </svg>
              </div>
              <div className="hero-text">
                <h2 className="hero-title">Teleatención HODOM</h2>
                <p className="hero-subtitle">Hospital de San Carlos - Unidad de Telecontrol</p>
              </div>
            </div>
          </CardBody>
        </Card>

        {sesionesActivasList.length > 0 && (
          <section className="telecontrol-section">
            <h3 className="section-title">
              <span className="pulse-dot"></span>
              Sesiones Activas
            </h3>
            <div className="session-list">
              {sesionesActivasList.map(sesion => {
                const paciente = pacientes.find(p => p.id === sesion.pacienteId);
                if (!paciente) return null;
                return (
                  <Card key={sesion.id} className="session-card session-active">
                    <CardBody>
                      <div className="session-header">
                        <div className="session-patient">
                          <div className="session-avatar">
                            {paciente.nombre.split(' ').map(n => n[0]).slice(0, 2).join('')}
                          </div>
                          <div>
                            <div className="session-name">{paciente.nombre}</div>
                            <div className="session-code">{paciente.episodios[0].codigo}</div>
                          </div>
                        </div>
                        <Badge variant="success">En Sesión</Badge>
                      </div>
                      <div className="session-meta">
                        <span>Iniciada: {sesion.fechaInicio}</span>
                        <span>•</span>
                        <span>{profesionalActual.nombre}</span>
                      </div>
                      <Button 
                        variant="primary" 
                        fullWidth 
                        size="sm"
                        onClick={() => handleIniciarSesion(paciente.id)}
                      >
                        Unirse a Sesión
                      </Button>
                    </CardBody>
                  </Card>
                );
              })}
            </div>
          </section>
        )}

        {sesionesEnEspera.length > 0 && (
          <section className="telecontrol-section">
            <h3 className="section-title">En Espera de Inicio</h3>
            <div className="session-list">
              {sesionesEnEspera.map(sesion => {
                const paciente = pacientes.find(p => p.id === sesion.pacienteId);
                if (!paciente) return null;
                return (
                  <Card key={sesion.id} className="session-card session-waiting">
                    <CardBody>
                      <div className="session-header">
                        <div className="session-patient">
                          <div className="session-avatar session-avatar-waiting">
                            {paciente.nombre.split(' ').map(n => n[0]).slice(0, 2).join('')}
                          </div>
                          <div>
                            <div className="session-name">{paciente.nombre}</div>
                            <div className="session-code">{paciente.episodios[0].codigo}</div>
                          </div>
                        </div>
                        <Badge variant="warning">En Espera</Badge>
                      </div>
                      <div className="session-meta">
                        <span>Programada: {sesion.fechaProgramada}</span>
                      </div>
                      <Button 
                        variant="primary" 
                        fullWidth 
                        size="sm"
                        onClick={() => handleIniciarSesion(paciente.id)}
                      >
                        Iniciar Teleatención
                      </Button>
                    </CardBody>
                  </Card>
                );
              })}
            </div>
          </section>
        )}

        <section className="telecontrol-section">
          <h3 className="section-title">Pacientes con Consentimiento</h3>
          <div className="patient-list">
            {pacientes
              .filter(p => p.consentimiento.estado === 'otorgado' && p.episodios.some(e => e.estado === 'activo'))
              .filter(p => !sesionesActivas.some(s => s.pacienteId === p.id))
              .map(paciente => (
                <PatientCard
                  key={paciente.id}
                  paciente={paciente}
                  showSesion={false}
                  onClick={() => handleIniciarSesion(paciente.id)}
                />
              ))}
          </div>
        </section>

        <section className="telecontrol-section">
          <h3 className="section-title">Interconsulta Rápida</h3>
          <Card className="interconsulta-card">
            <CardBody>
              <p className="interconsulta-desc">
                Solicitar interconsulta con otro profesional del equipo de salud.
              </p>
              <Button 
                variant="outline" 
                fullWidth
                icon={
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                  </svg>
                }
                onClick={() => navigate('/interconsulta')}
              >
                Nueva Interconsulta
              </Button>
            </CardBody>
          </Card>
        </section>
      </div>
    </Layout>
  );
}