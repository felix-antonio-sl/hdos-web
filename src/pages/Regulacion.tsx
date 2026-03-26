import { Layout } from '../components/Layout';
import { Card, CardBody } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import './Regulacion.css';

export function Regulacion() {
  const derivaciones = [
    { id: 1, paciente: 'Carlos Mendoza Fuentes', destino: 'Hospital Chillán', estado: 'pendiente', prioridad: 'alta' },
    { id: 2, paciente: ' Marta Elena Rojas Pérez', destino: 'CRS Sur', estado: 'aprobada', prioridad: 'media' },
    { id: 3, paciente: 'Juan Carlos Avalos', destino: 'Hospital Concepción', estado: 'rechazada', prioridad: 'baja' },
  ];

  return (
    <Layout title="Regulación Clínica">
      <div className="regulacion">
        <Card className="stats-card">
          <CardBody>
            <div className="reg-stats">
              <div className="reg-stat">
                <span className="stat-value">12</span>
                <span className="stat-label">Deriv. Pendientes</span>
              </div>
              <div className="reg-stat">
                <span className="stat-value">5</span>
                <span className="stat-label">En Proceso</span>
              </div>
              <div className="reg-stat">
                <span className="stat-value">28</span>
                <span className="stat-label">Hoy Atendidas</span>
              </div>
            </div>
          </CardBody>
        </Card>

        <Card className="derivaciones-card">
          <CardBody>
            <div className="derivaciones-header">
              <h3>Derivaciones Recientes</h3>
              <Button variant="outline" size="sm">
                Ver Todas
              </Button>
            </div>
            <div className="derivaciones-list">
              {derivaciones.map(der => (
                <div key={der.id} className="derivacion-item">
                  <div className="derivacion-info">
                    <span className="derivacion-paciente">{der.paciente}</span>
                    <span className="derivacion-destino">{der.destino}</span>
                  </div>
                  <div className="derivacion-meta">
                    <Badge 
                      variant={
                        der.prioridad === 'alta' ? 'danger' :
                        der.prioridad === 'media' ? 'warning' : 'default'
                      }
                    >
                      {der.prioridad}
                    </Badge>
                    <Badge 
                      variant={
                        der.estado === 'aprobada' ? 'success' :
                        der.estado === 'pendiente' ? 'warning' : 'danger'
                      }
                    >
                      {der.estado}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        <Card className="placeholder-card">
          <CardBody>
            <div className="placeholder-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 6v6l4 2"/>
              </svg>
            </div>
            <h2>Módulo de Regulación</h2>
            <p>Panel de regulación clínica en desarrollo.</p>
            <p className="hint">Funcionalidades de derivación y contrarreferencia en proceso.</p>
          </CardBody>
        </Card>
      </div>
    </Layout>
  );
}