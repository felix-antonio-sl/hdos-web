import { useState } from 'react';
import { Layout } from '../components/Layout';
import { Card, CardBody } from '../components/Card';
import { Badge } from '../components/Badge';
import { profesionales, profesionalActual } from '../data/mockData';
import './Equipo.css';

const disponibilidadColors: Record<string, string> = {
  disponible: 'var(--success)',
  en_servicio: 'var(--warning)',
  descanso: 'var(--info)',
  ausente: 'var(--danger)'
};

const turnosSimulados = [
  { id: 't1', nombre: 'Turno Mañana', hora: '07:00 - 15:00', profesionales: ['Dr. Andrés Montenegro', 'Enf. Roberto Mansilla'] },
  { id: 't2', nombre: 'Turno Tarde', hora: '15:00 - 23:00', profesionales: ['Dra. Carmen Luz Vega'] },
  { id: 't3', nombre: 'Turno Noche', hora: '23:00 - 07:00', profesionales: ['Enf. María Elena Carvajal'] }
];

export function Equipo() {
  const [activeTab, setActiveTab] = useState<'equipo' | 'turnos'>('equipo');

  const getAvatarLetters = (nombre: string) => {
    return nombre.split(' ').map(n => n[0]).slice(0, 2).join('');
  };

  return (
    <Layout title="Equipo / Roles / Turnos">
      <div className="equipo">
        <Card className="equipo-header-card">
          <CardBody>
            <div className="profesional-actual">
              <div className="avatar-large">
                {getAvatarLetters(profesionalActual.nombre)}
              </div>
              <div className="prof-info">
                <span className="prof-nombre">{profesionalActual.nombre}</span>
                <span className="prof-rol">{profesionalActual.rol} - {profesionalActual.especialidad || profesionalActual.servicio}</span>
              </div>
              <Badge variant="success">En Servicio</Badge>
            </div>
          </CardBody>
        </Card>

        <div className="tab-toggle">
          <button
            className={`tab-btn ${activeTab === 'equipo' ? 'active' : ''}`}
            onClick={() => setActiveTab('equipo')}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
            Equipo
          </button>
          <button
            className={`tab-btn ${activeTab === 'turnos' ? 'active' : ''}`}
            onClick={() => setActiveTab('turnos')}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
            Turnos
          </button>
        </div>

        {activeTab === 'equipo' ? (
          <div className="equipo-list">
            <h3 className="section-title">Personal en Servicio</h3>
            {profesionales.map(prof => (
              <Card key={prof.id} className="profesional-card">
                <CardBody>
                  <div className="prof-card-main">
                    <div className="prof-avatar">
                      {getAvatarLetters(prof.nombre)}
                    </div>
                    <div className="prof-card-info">
                      <span className="prof-card-nombre">{prof.nombre}</span>
                      <span className="prof-card-rut">{prof.rut}</span>
                      <span className="prof-card-servicio">{prof.servicio}</span>
                    </div>
                    <Badge 
                      variant={prof.id === profesionalActual.id ? 'success' : 'info'}
                      size="sm"
                    >
                      {prof.rol}
                    </Badge>
                  </div>
                  <div className="prof-card-meta">
                    <span className="meta-item">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                      </svg>
                      {prof.especialidad || prof.servicio}
                    </span>
                    <span 
                      className="meta-item disponibilidad"
                      style={{ color: disponibilidadColors.disponible }}
                    >
                      <span className="disp-dot" style={{ backgroundColor: disponibilidadColors.disponible }} />
                      Disponible
                    </span>
                  </div>
                </CardBody>
              </Card>
            ))}

            <h3 className="section-title">第四 Turno (Cuarto)</h3>
            <Card className="turno-card">
              <CardBody>
                <div className="turno-header">
                  <span className="turno-nombre">Turno Noche</span>
                  <span className="turno-horario">23:00 - 07:00</span>
                </div>
                <div className="turno-content">
                  <div className="turno-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                      <circle cx="12" cy="7" r="4"/>
                    </svg>
                    <span>Enf. María Elena Carvajal</span>
                    <Badge variant="info" size="sm">Cobertura</Badge>
                  </div>
                  <p className="turno-note">
                    Cobertura por licencia médica de Enf. Roberto Mansilla
                  </p>
                </div>
              </CardBody>
            </Card>
          </div>
        ) : (
          <div className="turnos-list">
            <h3 className="section-title">Programación de Turnos</h3>
            {turnosSimulados.map(turno => (
              <Card key={turno.id} className="turno-card">
                <CardBody>
                  <div className="turno-header">
                    <span className="turno-nombre">{turno.nombre}</span>
                    <Badge variant="default">{turno.hora}</Badge>
                  </div>
                  <div className="turno-profesionales">
                    {turno.profesionales.map((nombre, i) => (
                      <div key={i} className="turno-prof">
                        <div className="turno-avatar">
                          {getAvatarLetters(nombre)}
                        </div>
                        <span>{nombre}</span>
                      </div>
                    ))}
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}