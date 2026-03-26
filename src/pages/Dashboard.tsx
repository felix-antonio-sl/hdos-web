import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Card, CardBody } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { NetworkIndicator } from '../components/NetworkIndicator';
import { pacientes, sesionesActivas, alertas, profesionalActual, routeVehicles } from '../data/mockData';
import { useNetworkQuality } from '../hooks/useNetworkQuality';
import { formatDateTime, getBoardStageLabel, getRiesgoLabel, getMacroZonaLabel } from '../utils/helpers';
import './Dashboard.css';

export function Dashboard() {
  const navigate = useNavigate();
  const { networkState } = useNetworkQuality('buena');
  const [showAlerts, setShowAlerts] = useState(false);

  const pacientesActivos = pacientes.filter(p => p.episodios.some(e => e.estado === 'activo'));
  const sesionesEnEspera = sesionesActivas.filter(s => s.estado === 'en_espera');
  const sesionesActivasCount = sesionesActivas.filter(s => s.estado === 'activa').length;
  const alertasNoLeidas = alertas.filter(a => !a.leida).length;

  const enAlerta = pacientesActivos.filter(p => p.boardStage === 'en_alerta');
  const telecontrolHoy = pacientesActivos.filter(p => p.boardStage === 'telecontrol_hoy');
  const asignados = pacientesActivos.filter(p => p.routeAssignment?.assigned);
  const sinAsignar = pacientesActivos.filter(p => !p.routeAssignment?.assigned);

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
    <Layout title="Command Center">
      <div className="dashboard command-center">
        <div className="command-header">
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

          <Card className="clock-card">
            <CardBody>
              <div className="clock-display">
                <span className="clock-time">{new Date().toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' })}</span>
                <span className="clock-label">Hora Local</span>
              </div>
            </CardBody>
          </Card>
        </div>

        <div className="command-grid">
          <div className="command-row main-row">
            <Card className="census-summary" onClick={() => navigate('/censo')}>
              <CardBody>
                <div className="summary-header">
                  <h3>Censo Operativo</h3>
                  <Badge variant="info">{pacientesActivos.length}</Badge>
                </div>
                <div className="census-stages">
                  {(['ingreso_pendiente', 'estable', 'en_alerta', 'telecontrol_hoy', 'alta_probable'] as const).map(stage => {
                    const count = pacientesActivos.filter(p => p.boardStage === stage).length;
                    const stageInfo = getBoardStageLabel(stage);
                    return (
                      <div key={stage} className="stage-item">
                        <span className="stage-indicator" style={{ backgroundColor: stageInfo.color }} />
                        <span className="stage-name">{stageInfo.text}</span>
                        <span className="stage-count">{count}</span>
                      </div>
                    );
                  })}
                </div>
                <Button variant="primary" fullWidth size="sm" onClick={(e) => { e.stopPropagation(); navigate('/censo'); }}>
                  Ver Board
                </Button>
              </CardBody>
            </Card>

            <Card className="alerts-summary" onClick={() => setShowAlerts(!showAlerts)}>
              <CardBody>
                <div className="summary-header">
                  <h3>Alertas</h3>
                  {alertasNoLeidas > 0 && <Badge variant="danger">{alertasNoLeidas}</Badge>}
                </div>
                <div className="alerts-preview">
                  {alertas.slice(0, 3).map(alerta => (
                    <div key={alerta.id} className={`alert-preview alert-${alerta.tipo} ${alerta.leida ? 'read' : ''}`}>
                      <span className="alert-dot" />
                      <span className="alert-title">{alerta.titulo}</span>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>

            <Card className="telecontrol-summary" onClick={() => navigate('/telecontrol')}>
              <CardBody>
                <div className="summary-header">
                  <h3>Telecontrol</h3>
                  <Badge variant={sesionesActivasCount > 0 ? 'success' : 'default'}>{sesionesActivasCount} activas</Badge>
                </div>
                <div className="telecontrol-stats">
                  <div className="tele-stat">
                    <span className="tele-value">{telecontrolHoy.length}</span>
                    <span className="tele-label">Hoy</span>
                  </div>
                  <div className="tele-stat">
                    <span className="tele-value">{sesionesEnEspera.length}</span>
                    <span className="tele-label">En espera</span>
                  </div>
                </div>
                <Button variant="primary" fullWidth size="sm" onClick={(e) => { e.stopPropagation(); navigate('/telecontrol'); }}>
                  Abrir Centro
                </Button>
              </CardBody>
            </Card>
          </div>

          <div className="command-row secondary-row">
            <Card className="routes-summary" onClick={() => navigate('/rutas')}>
              <CardBody>
                <div className="summary-header">
                  <h3>Estado Rutas</h3>
                  <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); navigate('/rutas'); }}>
                    Ver Rutas
                  </Button>
                </div>
                <div className="routes-vehicles">
                  {routeVehicles.map(vehicle => (
                    <div key={vehicle.id} className="vehicle-item" style={{ borderLeftColor: vehicle.color }}>
                      <div className="vehicle-info">
                        <span className="vehicle-name">{vehicle.nombre}</span>
                        <span className="vehicle-zone">{getMacroZonaLabel(vehicle.macroZona).text}</span>
                      </div>
                      <div className="vehicle-metrics">
                        <span className="metric">
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                            <circle cx="9" cy="7" r="4"/>
                          </svg>
                          {vehicle.pacientes.length}
                        </span>
                        <span className="metric">
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                            <circle cx="12" cy="10" r="3"/>
                          </svg>
                          {vehicle.metricas.kmRecorrido}km
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="routes-summary-footer">
                  <span className="assigned-count">{asignados.length} asignados</span>
                  <span className="unassigned-count">{sinAsignar.length} sin asignar</span>
                </div>
              </CardBody>
            </Card>

            <Card className="critical-patients">
              <CardBody>
                <div className="summary-header">
                  <h3>Pacientes en Alerta</h3>
                  <Badge variant="danger">{enAlerta.length}</Badge>
                </div>
                <div className="critical-list">
                  {enAlerta.map(paciente => {
                    const riesgo = getRiesgoLabel(paciente.riesgo || 'alto');
                    return (
                      <div 
                        key={paciente.id} 
                        className="critical-item"
                        onClick={() => navigate(`/paciente/${paciente.id}`)}
                      >
                        <div className="critical-avatar">
                          {paciente.nombre.split(' ').map(n => n[0]).slice(0, 2).join('')}
                        </div>
                        <div className="critical-info">
                          <span className="critical-name">{paciente.nombre}</span>
                          <span className="critical-diagnosis">{paciente.diagnosticoResumido || paciente.episodios[0]?.motivoConsulta}</span>
                        </div>
                        <div className="critical-risk" style={{ color: riesgo.color }}>
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                            <circle cx="12" cy="12" r="10"/>
                          </svg>
                        </div>
                      </div>
                    );
                  })}
                  {enAlerta.length === 0 && (
                    <div className="no-critical">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      <span>Sin pacientes en alerta</span>
                    </div>
                  )}
                </div>
              </CardBody>
            </Card>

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
                    Teleatención
                  </Button>
                  <Button 
                    variant="outline" 
                    fullWidth
                    icon={
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z"/>
                      </svg>
                    }
                    onClick={() => navigate('/censo')}
                  >
                    Censo Board
                  </Button>
                  <Button 
                    variant="outline" 
                    fullWidth
                    icon={
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/>
                        <line x1="8" y1="2" x2="8" y2="18"/>
                        <line x1="16" y1="6" x2="16" y2="22"/>
                      </svg>
                    }
                    onClick={() => navigate('/rutas')}
                  >
                    Rutas
                  </Button>
                </div>
              </CardBody>
            </Card>
          </div>
        </div>

        {showAlerts && (
          <Card className="alerts-full">
            <CardBody>
              <div className="alerts-header">
                <h3 className="section-title">Alertas del Sistema</h3>
                <button onClick={() => setShowAlerts(false)}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              </div>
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
                      {alerta.tipo === 'error' && (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="10"/>
                          <line x1="15" y1="9" x2="9" y2="15"/>
                          <line x1="9" y1="9" x2="15" y2="15"/>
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
            </CardBody>
          </Card>
        )}

        <div className="hodom-context">
          <h4 className="context-title">HODOM OS</h4>
          <div className="context-links">
            <button onClick={() => navigate('/')}>Panel</button>
            <button onClick={() => navigate('/censo')}>Censo</button>
            <button onClick={() => navigate('/rutas')}>Rutas</button>
            <button onClick={() => navigate('/telecontrol')}>Telecontrol</button>
            <button onClick={() => navigate('/regulacion')}>Regulación</button>
          </div>
        </div>
      </div>
    </Layout>
  );
}