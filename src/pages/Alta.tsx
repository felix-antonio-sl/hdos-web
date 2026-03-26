import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Card, CardBody } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { solicitudesAlta } from '../data/mockData';
import { EstadoAlta } from '../types';
import './Alta.css';

const estadoLabels: Record<EstadoAlta, { text: string; variant: 'warning' | 'info' | 'success' | 'default' }> = {
  solicitada: { text: 'Solicitada', variant: 'warning' },
  en_evaluacion: { text: 'En Evaluación', variant: 'info' },
  aprobada: { text: 'Aprobada', variant: 'success' },
  contrarreferida: { text: 'Contrarreferida', variant: 'default' }
};

const destinoLabels = {
  domicilio: 'Domicilio',
  APS: 'Atención Primaria',
  nivel_secundario: 'Nivel Secundario',
  nivel_terciario: 'Nivel Terciario'
};

export function Alta() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<EstadoAlta | 'todos'>('todos');
  const [selected, setSelected] = useState<string | null>(null);

  const filteredSolicitudes = filter === 'todos'
    ? solicitudesAlta
    : solicitudesAlta.filter(s => s.estado === filter);

  const stats = {
    total: solicitudesAlta.length,
    solicitadas: solicitudesAlta.filter(s => s.estado === 'solicitada').length,
    enEvaluacion: solicitudesAlta.filter(s => s.estado === 'en_evaluacion').length,
    aprobadas: solicitudesAlta.filter(s => s.estado === 'aprobada').length
  };

  return (
    <Layout title="Alta / Contrarreferencia">
      <div className="alta">
        <Card className="stats-card">
          <CardBody>
            <div className="alta-stats">
              <div className="stat-item">
                <span className="stat-value">{stats.total}</span>
                <span className="stat-label">Total</span>
              </div>
              <div className="stat-item pending">
                <span className="stat-value">{stats.solicitadas}</span>
                <span className="stat-label">Solicitadas</span>
              </div>
              <div className="stat-item evaluating">
                <span className="stat-value">{stats.enEvaluacion}</span>
                <span className="stat-label">En Evaluación</span>
              </div>
              <div className="stat-item approved">
                <span className="stat-value">{stats.aprobadas}</span>
                <span className="stat-label">Aprobadas</span>
              </div>
            </div>
          </CardBody>
        </Card>

        <div className="filter-tabs">
          {(['todos', 'solicitada', 'en_evaluacion', 'aprobada', 'contrarreferida'] as const).map(estado => (
            <button
              key={estado}
              className={`filter-tab ${filter === estado ? 'active' : ''}`}
              onClick={() => setFilter(estado)}
            >
              {estado === 'todos' ? 'Todos' : estadoLabels[estado].text}
            </button>
          ))}
        </div>

        <div className="altas-list">
          {filteredSolicitudes.map(solicitud => {
            const estado = estadoLabels[solicitud.estado];
            return (
              <Card
                key={solicitud.id}
                className={`alta-card ${selected === solicitud.id ? 'selected' : ''}`}
                onClick={() => setSelected(selected === solicitud.id ? null : solicitud.id)}
              >
                <CardBody>
                  <div className="alta-header">
                    <div className="patient-info">
                      <span className="patient-name">{solicitud.pacienteNombre}</span>
                      <span className="patient-rut">{solicitud.rutPaciente}</span>
                    </div>
                    <Badge variant={estado.variant}>{estado.text}</Badge>
                  </div>

                  <div className="alta-meta">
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
                      <Badge variant="default" size="sm">{solicitud.tipo.replace('_', ' ')}</Badge>
                    </span>
                    <span className="meta-item">
                      <Badge variant="info" size="sm">{destinoLabels[solicitud.destino]}</Badge>
                    </span>
                  </div>

                  <div className="alta-motivo">
                    {solicitud.motivo}
                  </div>

                  {selected === solicitud.id && (
                    <div className="alta-detail">
                      <div className="detail-section">
                        <h4>Resumen Clínico</h4>
                        <p>{solicitud.resumenClinico}</p>
                      </div>

                      {solicitud.medicacionAlta && (
                        <div className="detail-section">
                          <h4>Medicación al Alta</h4>
                          <p className="medicacion">{solicitud.medicacionAlta}</p>
                        </div>
                      )}

                      <div className="detail-section">
                        <h4>Controles Pendientes</h4>
                        <ul className="controles-list">
                          {solicitud.controlesPendientes.map((c, i) => (
                            <li key={i}>{c}</li>
                          ))}
                        </ul>
                      </div>

                      {solicitud.observaciones && (
                        <div className="detail-section">
                          <h4>Observaciones</h4>
                          <p className="observaciones">{solicitud.observaciones}</p>
                        </div>
                      )}

                      <div className="detail-actions">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/print/${solicitud.pacienteId}`);
                          }}
                        >
                          Imprimir Resumen
                        </Button>
                        {solicitud.estado === 'solicitada' && (
                          <>
                            <Button variant="primary" size="sm">Evaluar</Button>
                          </>
                        )}
                        {solicitud.estado === 'en_evaluacion' && (
                          <>
                            <Button variant="primary" size="sm">Aprobar Alta</Button>
                            <Button variant="outline" size="sm">Solicitar Info</Button>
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