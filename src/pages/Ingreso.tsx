import { useState } from 'react';
import { Layout } from '../components/Layout';
import { Card, CardBody } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { solicitudesIngreso } from '../data/mockData';
import { EstadoIngreso } from '../types';
import './Ingreso.css';

const estadoLabels: Record<EstadoIngreso, { text: string; variant: 'warning' | 'info' | 'success' | 'danger' }> = {
  pendiente: { text: 'Pendiente', variant: 'warning' },
  en_evaluacion: { text: 'En Evaluación', variant: 'info' },
  aprobado: { text: 'Aprobado', variant: 'success' },
  rechazado: { text: 'Rechazado', variant: 'danger' }
};

export function Ingreso() {
  const [filter, setFilter] = useState<EstadoIngreso | 'todos'>('todos');
  const [selected, setSelected] = useState<string | null>(null);

  const filteredSolicitudes = filter === 'todos' 
    ? solicitudesIngreso 
    : solicitudesIngreso.filter(s => s.estado === filter);

  const stats = {
    total: solicitudesIngreso.length,
    pendientes: solicitudesIngreso.filter(s => s.estado === 'pendiente').length,
    enEvaluacion: solicitudesIngreso.filter(s => s.estado === 'en_evaluacion').length,
    aprobados: solicitudesIngreso.filter(s => s.estado === 'aprobado').length
  };

  return (
    <Layout title="Ingreso / Elegibilidad">
      <div className="ingreso">
        <Card className="stats-card">
          <CardBody>
            <div className="ingreso-stats">
              <div className="stat-item">
                <span className="stat-value">{stats.total}</span>
                <span className="stat-label">Total</span>
              </div>
              <div className="stat-item pending">
                <span className="stat-value">{stats.pendientes}</span>
                <span className="stat-label">Pendientes</span>
              </div>
              <div className="stat-item evaluating">
                <span className="stat-value">{stats.enEvaluacion}</span>
                <span className="stat-label">En Evaluación</span>
              </div>
              <div className="stat-item approved">
                <span className="stat-value">{stats.aprobados}</span>
                <span className="stat-label">Aprobados</span>
              </div>
            </div>
            <div className="cupos-display">
              <span className="cupos-label">Cupos disponibles:</span>
              <span className="cupos-value">18<span className="cupos-total">/20</span></span>
              <div className="cupos-bar">
                <div className="cupos-fill" style={{ width: '10%' }} />
              </div>
            </div>
          </CardBody>
        </Card>

        <div className="filter-tabs">
          {(['todos', 'pendiente', 'en_evaluacion', 'aprobado', 'rechazado'] as const).map(estado => (
            <button
              key={estado}
              className={`filter-tab ${filter === estado ? 'active' : ''}`}
              onClick={() => setFilter(estado)}
            >
              {estado === 'todos' ? 'Todos' : estadoLabels[estado].text}
            </button>
          ))}
        </div>

        <div className="solicitudes-list">
          {filteredSolicitudes.map(solicitud => {
            const estado = estadoLabels[solicitud.estado];
            return (
              <Card 
                key={solicitud.id} 
                className={`solicitud-card ${selected === solicitud.id ? 'selected' : ''}`}
                onClick={() => setSelected(selected === solicitud.id ? null : solicitud.id)}
              >
                <CardBody>
                  <div className="solicitud-header">
                    <div className="patient-info">
                      <span className="patient-name">{solicitud.nombrePaciente}</span>
                      <span className="patient-rut">{solicitud.rutPaciente}</span>
                    </div>
                    <Badge variant={estado.variant}>{estado.text}</Badge>
                  </div>
                  
                  <div className="solicitud-meta">
                    <span className="meta-item">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                        <line x1="16" y1="2" x2="16" y2="6"/>
                        <line x1="8" y1="2" x2="8" y2="6"/>
                        <line x1="3" y1="10" x2="21" y2="10"/>
                      </svg>
                      {solicitud.fechaSolicitud}
                    </span>
                    <span className="meta-item">
                      <Badge variant="default" size="sm">{solicitud.tipo}</Badge>
                    </span>
                    <span className="meta-item">
                      <Badge variant="default" size="sm">{solicitud.origen}</Badge>
                    </span>
                  </div>

                  <div className="solicitud-diagnostico">
                    {solicitud.diagnosticoPresuntivo}
                  </div>

                  {selected === solicitud.id && (
                    <div className="solicitud-detail">
                      <div className="detail-section">
                        <h4>Motivo de Consulta</h4>
                        <p>{solicitud.motivoConsulta}</p>
                      </div>
                      
                      <div className="detail-section">
                        <h4>Criterios Clínicos</h4>
                        <ul>
                          {solicitud.criteriosClinicos.map((c, i) => (
                            <li key={i}>{c}</li>
                          ))}
                        </ul>
                      </div>

                      {solicitud.criteriosExcluyentes && (
                        <div className="detail-section exclusion">
                          <h4>Criterios Excluyentes</h4>
                          <ul>
                            {solicitud.criteriosExcluyentes.map((c, i) => (
                              <li key={i}>{c}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="detail-section">
                        <h4>Criterios Administrativos</h4>
                        <ul>
                          {solicitud.criteriosAdministrativos.map((c, i) => (
                            <li key={i}>{c}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="score-section">
                        <div className="score-item">
                          <span className="score-label">Score de Elegibilidad</span>
                          <span className={`score-value ${solicitud.scoreElegibilidad >= 80 ? 'high' : solicitud.scoreElegibilidad >= 60 ? 'medium' : 'low'}`}>
                            {solicitud.scoreElegibilidad}
                          </span>
                        </div>
                      </div>

                      {solicitud.observaciones && (
                        <div className="detail-section">
                          <h4>Observaciones</h4>
                          <p className="observaciones">{solicitud.observaciones}</p>
                        </div>
                      )}

                      <div className="detail-actions">
                        {solicitud.estado === 'pendiente' && (
                          <>
                            <Button variant="primary" size="sm">Evaluar</Button>
                            <Button variant="outline" size="sm">Solicitar Info</Button>
                          </>
                        )}
                        {solicitud.estado === 'en_evaluacion' && (
                          <>
                            <Button variant="primary" size="sm">Aprobar</Button>
                            <Button variant="danger" size="sm">Rechazar</Button>
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </CardBody>
              </Card>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}