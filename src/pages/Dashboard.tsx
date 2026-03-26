import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Card, CardBody } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { NetworkIndicator } from '../components/NetworkIndicator';
import { pacientes, sesionesActivas, alertas, profesionalActual } from '../data/mockData';
import { useNetworkQuality } from '../hooks/useNetworkQuality';
import { formatDateTime } from '../utils/helpers';
import './Dashboard.css';

export function Dashboard() {
  const navigate = useNavigate();
  const { networkState } = useNetworkQuality('buena');
  const [showAlerts, setShowAlerts] = useState(false);

  const pacientesActivos = pacientes.filter(p => p.episodios.some(e => e.estado === 'activo'));
  const sesionesEnEspera = sesionesActivas.filter(s => s.estado === 'en_espera');
  const sesionesActivasCount = sesionesActivas.filter(s => s.estado === 'activa').length;
  const alertasNoLeidas = alertas.filter(a => !a.leida).length;

  const handleStartTeleatencion = () => {
    const pacienteConSesion = pacientes.find(p => 
      sesionesActivas.some(s => s.pacienteId === p.id && s.estado === 'en_espera')
    );
    if (pacienteConSesion) {
      navigate(`/telecontrol/sesion/${pacienteConSesion.id}`);
    } else {
      navigate('/telecontrol');
    }
  };

  return (
    <Layout title="Panel General">
      <div className="dashboard">
        <Card className="welcome-card">
          <CardBody>
            <div className="welcome-content">
              <div className="welcome-text">
                <h2 className="welcome-title">Buenos días, Dr.</h2>
                <p className="welcome-subtitle">{profesionalActual.nombre}</p>
                <p className="welcome-date">{new Date().toLocaleDateString('es-CL', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</p>
              </div>
              <NetworkIndicator 
                quality={networkState.quality} 
                latency={networkState.latency}
                showDetails 
              />
            </div>
          </CardBody>
        </Card>

        <div className="stats-grid">
          <Card className="stat-card" onClick={() => navigate('/censo')}>
            <CardBody>
              <div className="stat-value">{pacientesActivos.length}</div>
              <div className="stat-label">Pacientes Activos</div>
              <div className="stat-icon stat-icon-patients">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                </svg>
              </div>
            </CardBody>
          </Card>

          <Card className="stat-card" onClick={() => navigate('/telecontrol')}>
            <CardBody>
              <div className="stat-value">{sesionesActivasCount}</div>
              <div className="stat-label">Sesiones Activas</div>
              <div className="stat-icon stat-icon-sessions">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M15 10l4.553-2.276A1 1 0 0 1 21 8.618v6.764a1 1 0 0 1-1.447.894L15 14M5 18h8a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2z"/>
                </svg>
              </div>
            </CardBody>
          </Card>

          <Card className="stat-card stat-card-warning" onClick={handleStartTeleatencion}>
            <CardBody>
              <div className="stat-value">{sesionesEnEspera.length}</div>
              <div className="stat-label">En Espera</div>
              <div className="stat-icon stat-icon-waiting">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
            </CardBody>
          </Card>
        </div>

        <Card className="quick-actions-card">
          <CardBody>
            <h3 className="section-title">Acciones Rápidas</h3>
            <div className="quick-actions">
              <Button 
                variant="primary" 
                fullWidth 
                icon={
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M15 10l4.553-2.276A1 1 0 0 1 21 8.618v6.764a1 1 0 0 1-1.447.894L15 14M5 18h8a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2z"/>
                  </svg>
                }
                onClick={handleStartTeleatencion}
              >
                Iniciar Teleatención
              </Button>
              <Button 
                variant="outline" 
                fullWidth
                icon={
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                }
                onClick={() => navigate('/censo')}
              >
                Ver Censo
              </Button>
            </div>
          </CardBody>
        </Card>

        <Card className="alerts-card">
          <CardBody>
            <div className="alerts-header" onClick={() => setShowAlerts(!showAlerts)}>
              <h3 className="section-title">
                Alertas
                {alertasNoLeidas > 0 && (
                  <Badge variant="danger" size="md">{alertasNoLeidas}</Badge>
                )}
              </h3>
              <svg 
                width="20" 
                height="20" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2"
                className={`alerts-chevron ${showAlerts ? 'open' : ''}`}
              >
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </div>
            {showAlerts && (
              <div className="alerts-list">
                {alertas.map(alerta => (
                  <div 
                    key={alerta.id} 
                    className={`alert-item alert-${alerta.tipo} ${alerta.leida ? 'read' : ''}`}
                  >
                    <div className="alert-icon">
                      {alerta.tipo === 'warning' && (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                          <line x1="12" y1="9" x2="12" y2="13"/>
                          <line x1="12" y1="17" x2="12.01" y2="17"/>
                        </svg>
                      )}
                      {alerta.tipo === 'info' && (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="10"/>
                          <line x1="12" y1="16" x2="12" y2="12"/>
                          <line x1="12" y1="8" x2="12.01" y2="8"/>
                        </svg>
                      )}
                      {alerta.tipo === 'success' && (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                          <polyline points="22 4 12 14.01 9 11.01"/>
                        </svg>
                      )}
                    </div>
                    <div className="alert-content">
                      <div className="alert-title">{alerta.titulo}</div>
                      <div className="alert-message">{alerta.mensaje}</div>
                      <div className="alert-time">{formatDateTime(alerta.timestamp)}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardBody>
        </Card>

        <div className="hodom-context">
          <h4 className="context-title">HODOM OS</h4>
          <div className="context-links">
            <button onClick={() => navigate('/')}>Panel General</button>
            <button onClick={() => navigate('/registro')}>Registro Móvil</button>
            <button onClick={() => navigate('/regulacion')}>Regulación</button>
            <button>Georreferenciación</button>
            <button>Alta/Contrarreferencia</button>
          </div>
        </div>
      </div>
    </Layout>
  );
}