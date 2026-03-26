import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Card, CardBody } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import './Regulacion.css';

const derivacionesData = [
  { id: 1, paciente: 'Luis Alberto Fernández Vilches', rut: '14.321.098-5', destino: 'Hospital Hernán Henríquez', estado: 'pendiente', prioridad: 'alta', tipo: 'urgenciaqx', fecha: '26-03-2026 12:30' },
  { id: 2, paciente: 'Pedro Antonio Muñoz Candia', rut: '6.543.210-7', destino: 'CRS Chillán', estado: 'aprobada', prioridad: 'media', tipo: 'consulta', fecha: '26-03-2026 08:00' },
  { id: 3, paciente: 'Sofía del Pilar Ñancucheo', rut: '18.765.432-8', destino: 'Hospital de Chillán', estado: 'en_proceso', prioridad: 'media', tipo: 'interconsulta', fecha: '26-03-2026 10:15' },
  { id: 4, paciente: 'Gloria del Carmen Riffo', rut: '7.654.321-0', destino: 'Consultorio San Carlos', estado: 'aprobada', prioridad: 'baja', tipo: 'contrarreferencia', fecha: '25-03-2026 14:00' },
];

const interconsultasData = [
  { id: 1, paciente: 'María Elena Gutiérrez', tipo: 'Cardiología', solicitante: 'Dr. Montenegro', estado: 'pendiente', fecha: '26-03-2026 09:00' },
  { id: 2, paciente: 'Carmen Gloria Jara', tipo: 'Neumología', solicitante: 'Dr. Montenegro', estado: 'respondida', fecha: '26-03-2026 08:30' },
];

export function Regulacion() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'derivaciones' | 'interconsultas' | ' APS'>('derivaciones');

  const stats = {
    derivacionesPendientes: derivacionesData.filter(d => d.estado === 'pendiente').length,
    interconsultasPendientes: interconsultasData.filter(i => i.estado === 'pendiente').length,
    enProceso: derivacionesData.filter(d => d.estado === 'en_proceso').length,
    resueltas: 28
  };

  return (
    <Layout title="Regulación Clínica">
      <div className="regulacion">
        <Card className="stats-card">
          <CardBody>
            <div className="reg-stats">
              <div className="reg-stat">
                <span className="stat-value">{stats.derivacionesPendientes}</span>
                <span className="stat-label">Deriv. Pendientes</span>
              </div>
              <div className="reg-stat">
                <span className="stat-value">{stats.interconsultasPendientes}</span>
                <span className="stat-label">Interc. Pendientes</span>
              </div>
              <div className="reg-stat">
                <span className="stat-value">{stats.enProceso}</span>
                <span className="stat-label">En Proceso</span>
              </div>
              <div className="reg-stat">
                <span className="stat-value">{stats.resueltas}</span>
                <span className="stat-label">Resueltas Hoy</span>
              </div>
            </div>
          </CardBody>
        </Card>

        <div className="tab-toggle">
          <button
            className={`tab-btn ${activeTab === 'derivaciones' ? 'active' : ''}`}
            onClick={() => setActiveTab('derivaciones')}
          >
            Derivaciones
          </button>
          <button
            className={`tab-btn ${activeTab === 'interconsultas' ? 'active' : ''}`}
            onClick={() => setActiveTab('interconsultas')}
          >
            Interconsultas
          </button>
          <button
            className={`tab-btn ${activeTab === ' APS' ? 'active' : ''}`}
            onClick={() => setActiveTab(' APS')}
          >
            Contrarreferencia APS
          </button>
        </div>

        {activeTab === 'derivaciones' && (
          <div className="derivaciones-section">
            <Card className="derivaciones-card">
              <CardBody>
                <div className="section-header">
                  <h3>Derivaciones Recientes</h3>
                  <Button variant="primary" size="sm">
                    Nueva Derivación
                  </Button>
                </div>
                <div className="derivaciones-list">
                  {derivacionesData.map(der => (
                    <div key={der.id} className="derivacion-item">
                      <div className="derivacion-main">
                        <div className="derivacion-patient">
                          <span className="patient-name">{der.paciente}</span>
                          <span className="patient-rut">{der.rut}</span>
                        </div>
                        <div className="derivacion-destino">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                            <polyline points="9 22 9 12 15 12 15 22"/>
                          </svg>
                          <span>{der.destino}</span>
                        </div>
                      </div>
                      <div className="derivacion-meta">
                        <Badge variant="default" size="sm">{der.tipo}</Badge>
                        <Badge 
                          variant={
                            der.prioridad === 'alta' ? 'danger' :
                            der.prioridad === 'media' ? 'warning' : 'default'
                          }
                          size="sm"
                        >
                          {der.prioridad}
                        </Badge>
                        <Badge 
                          variant={
                            der.estado === 'aprobada' ? 'success' :
                            der.estado === 'pendiente' ? 'warning' :
                            der.estado === 'en_proceso' ? 'info' : 'default'
                          }
                          size="sm"
                        >
                          {der.estado}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>

            <Card className="protocolo-card">
              <CardBody>
                <h3>Protocolo de Derivación</h3>
                <div className="protocolo-content">
                  <p><strong>Criterios de derivación urgente:</strong></p>
                  <ul>
                    <li>Paciente inestable hemodinámicamente</li>
                    <li>Requiere intervención quirúrgica urgente</li>
                    <li>Patología que requiere nivel terciario</li>
                    <li>Fallo de respuesta a tratamiento en 24h</li>
                  </ul>
                </div>
                <div className="protocolo-actions">
                  <Button variant="outline" size="sm" onClick={() => navigate('/protocolos')}>
                    Ver Protocolo Completo
                  </Button>
                </div>
              </CardBody>
            </Card>
          </div>
        )}

        {activeTab === 'interconsultas' && (
          <div className="interconsultas-section">
            <Card className="interconsultas-card">
              <CardBody>
                <div className="section-header">
                  <h3>Interconsultas</h3>
                  <Button variant="primary" size="sm" onClick={() => navigate('/interconsulta')}>
                    Nueva Interconsulta
                  </Button>
                </div>
                <div className="interconsultas-list">
                  {interconsultasData.map(int => (
                    <div key={int.id} className="interconsulta-item">
                      <div className="interconsulta-main">
                        <span className="patient-name">{int.paciente}</span>
                        <span className="interconsulta-tipo">{int.tipo}</span>
                      </div>
                      <div className="interconsulta-meta">
                        <span className="solicitante">Solicitado por: {int.solicitante}</span>
                        <Badge 
                          variant={int.estado === 'pendiente' ? 'warning' : 'success'}
                          size="sm"
                        >
                          {int.estado}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>
          </div>
        )}

        {activeTab === ' APS' && (
          <div className="aps-section">
            <Card className="aps-card">
              <CardBody>
                <h3>Contrarreferencia a Atención Primaria</h3>
                <p className="section-desc">
                  Gestión de contrarreferencias y seguimiento con equipos de Atención Primaria de la red.
                </p>
                <div className="aps-list">
                  <div className="aps-item">
                    <div className="aps-info">
                      <span className="aps-establishment">CESFAM San Carlos</span>
                      <span className="aps-contact">Dr. Juan Pérez • 200 pacientes en seguimiento</span>
                    </div>
                    <Badge variant="success">Activo</Badge>
                  </div>
                  <div className="aps-item">
                    <div className="aps-info">
                      <span className="aps-establishment">CESFAM Chillán Viejo</span>
                      <span className="aps-contact">Dra. María López • 85 pacientes en seguimiento</span>
                    </div>
                    <Badge variant="success">Activo</Badge>
                  </div>
                  <div className="aps-item">
                    <div className="aps-info">
                      <span className="aps-establishment">SAPU San Carlos</span>
                      <span className="aps-contact">Enf. Roberto Muñoz • 12 pacientes en seguimiento</span>
                    </div>
                    <Badge variant="info">Enlace activo</Badge>
                  </div>
                </div>
              </CardBody>
            </Card>
          </div>
        )}
      </div>
    </Layout>
  );
}