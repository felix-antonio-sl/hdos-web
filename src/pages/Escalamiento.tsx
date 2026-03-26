import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Card, CardBody } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { escalamientos } from '../data/mockData';
import type { Escalamiento, EstadoEscalamiento, NivelEscalamiento } from '../types';
import './Escalamiento.css';

const estadoLabels: Record<EstadoEscalamiento, { text: string; variant: 'warning' | 'info' | 'success' | 'default' }> = {
  abierto: { text: 'Abierto', variant: 'warning' },
  en_proceso: { text: 'En Proceso', variant: 'info' },
  resuelto: { text: 'Resuelto', variant: 'success' },
  cerrado: { text: 'Cerrado', variant: 'default' }
};

const nivelLabels: Record<NivelEscalamiento, { text: string; color: string }> = {
  '1': { text: 'Nivel 1', color: 'var(--info)' },
  '2': { text: 'Nivel 2', color: 'var(--warning)' },
  '3': { text: 'Nivel 3', color: 'var(--danger)' },
  '4': { text: 'Nivel 4', color: '#9333ea' }
};

const tipoLabels: Record<Escalamiento['tipo'], string> = {
  clinico: 'Clínico',
  logistico: 'Logístico',
  tecnico: 'Técnico',
  administrativo: 'Administrativo'
};

export function Escalamiento() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<EstadoEscalamiento | 'todos'>('abierto');
  const [selected, setSelected] = useState<string | null>(null);

  const filteredEscalamientos = filter === 'todos'
    ? escalamientos
    : escalamientos.filter(e => e.estado === filter);

  const stats = {
    total: escalamientos.length,
    abiertos: escalamientos.filter(e => e.estado === 'abierto').length,
    enProceso: escalamientos.filter(e => e.estado === 'en_proceso').length,
    resueltos: escalamientos.filter(e => e.estado === 'resuelto').length
  };

  return (
    <Layout title="Escalamiento / Alertas">
      <div className="escalamiento">
        <Card className="stats-card">
          <CardBody>
            <div className="escalamiento-stats">
              <div className="stat-item">
                <span className="stat-value">{stats.abiertos}</span>
                <span className="stat-label">Abiertos</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{stats.enProceso}</span>
                <span className="stat-label">En Proceso</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{stats.resueltos}</span>
                <span className="stat-label">Resueltos</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{stats.total}</span>
                <span className="stat-label">Total</span>
              </div>
            </div>
          </CardBody>
        </Card>

        <div className="filter-tabs">
          <button
            className={`filter-tab ${filter === 'abierto' ? 'active' : ''}`}
            onClick={() => setFilter('abierto')}
          >
            Abiertos
          </button>
          <button
            className={`filter-tab ${filter === 'en_proceso' ? 'active' : ''}`}
            onClick={() => setFilter('en_proceso')}
          >
            En Proceso
          </button>
          <button
            className={`filter-tab ${filter === 'resuelto' ? 'active' : ''}`}
            onClick={() => setFilter('resuelto')}
          >
            Resueltos
          </button>
          <button
            className={`filter-tab ${filter === 'todos' ? 'active' : ''}`}
            onClick={() => setFilter('todos')}
          >
            Todos
          </button>
        </div>

        <div className="escalamientos-list">
          {filteredEscalamientos.map(esc => {
            const estado = estadoLabels[esc.estado];
            const nivel = nivelLabels[esc.nivel];
            return (
              <Card
                key={esc.id}
                className={`escalamiento-card ${selected === esc.id ? 'selected' : ''}`}
                onClick={() => setSelected(selected === esc.id ? null : esc.id)}
              >
                <CardBody>
                  <div className="esc-header">
                    <div className="esc-nivel" style={{ borderColor: nivel.color }}>
                      <span style={{ color: nivel.color }}>{nivel.text}</span>
                    </div>
                    <Badge variant={estado.variant}>{estado.text}</Badge>
                  </div>

                  <h3 className="esc-titulo">{esc.titulo}</h3>
                  <p className="esc-desc">{esc.descripcion}</p>

                  <div className="esc-meta">
                    <span className="meta-item">
                      <Badge variant="default" size="sm">{tipoLabels[esc.tipo]}</Badge>
                    </span>
                    <span className="meta-item">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                        <line x1="16" y1="2" x2="16" y2="6"/>
                        <line x1="8" y1="2" x2="8" y2="6"/>
                        <line x1="3" y1="10" x2="21" y2="10"/>
                      </svg>
                      {esc.fechaCreacion}
                    </span>
                    {esc.pacienteNombre && (
                      <span className="meta-item patient">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                          <circle cx="12" cy="7" r="4"/>
                        </svg>
                        {esc.pacienteNombre}
                      </span>
                    )}
                  </div>

                  {selected === esc.id && (
                    <div className="esc-detail">
                      {esc.asignadoA && (
                        <div className="detail-row">
                          <span className="detail-label">Asignado a:</span>
                          <span className="detail-value">{esc.asignadoA}</span>
                        </div>
                      )}
                      <div className="detail-row">
                        <span className="detail-label">Creado por:</span>
                        <span className="detail-value">{esc.creador}</span>
                      </div>
                      {esc.fechaActualizacion && (
                        <div className="detail-row">
                          <span className="detail-label">Última actualización:</span>
                          <span className="detail-value">{esc.fechaActualizacion}</span>
                        </div>
                      )}
                      {esc.resolucion && (
                        <div className="detail-section">
                          <h4>Resolución</h4>
                          <p>{esc.resolucion}</p>
                        </div>
                      )}
                      <div className="detail-actions">
                        {esc.pacienteId && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/paciente/${esc.pacienteId}`);
                            }}
                          >
                            Ver Paciente
                          </Button>
                        )}
                        {esc.estado === 'abierto' && (
                          <Button variant="primary" size="sm">Tomar Caso</Button>
                        )}
                        {esc.estado === 'en_proceso' && (
                          <Button variant="secondary" size="sm">Marcar Resuelto</Button>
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