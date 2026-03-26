import { useState } from 'react';
import { Layout } from '../components/Layout';
import { Card, CardBody } from '../components/Card';
import { Badge } from '../components/Badge';
import { indicadores } from '../data/mockData';
import { Indicador } from '../types';
import './Indicadores.css';

const categoriaLabels: Record<Indicador['categoria'], string> = {
  actividad: 'Actividad',
  calidad: 'Calidad',
  tiempo: 'Tiempos',
  recursos: 'Recursos',
  satisfaccion: 'Satisfacción'
};

const tendenciaIcons: Record<Indicador['tendencia'], JSX.Element> = {
  subiendo: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
      <polyline points="17 6 23 6 23 12"/>
    </svg>
  ),
  bajando: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/>
      <polyline points="17 18 23 18 23 12"/>
    </svg>
  ),
  estable: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="5" y1="12" x2="19" y2="12"/>
    </svg>
  )
};

const tendenciaColors: Record<Indicador['tendencia'], string> = {
  subiendo: 'var(--success)',
  bajando: 'var(--danger)',
  estable: 'var(--text-muted)'
};

export function Indicadores() {
  const [filter, setFilter] = useState<Indicador['categoria'] | 'todos'>('todos');

  const filteredIndicadores = filter === 'todos'
    ? indicadores
    : indicadores.filter(i => i.categoria === filter);

  const stats = {
    total: indicadores.length,
    sobreMeta: indicadores.filter(i => i.meta ? i.valorActual >= i.meta : false).length,
    bajoMeta: indicadores.filter(i => i.meta ? i.valorActual < i.meta : false).length,
    sinMeta: indicadores.filter(i => !i.meta).length
  };

  return (
    <Layout title="Indicadores / KPIs">
      <div className="indicadores">
        <Card className="stats-card">
          <CardBody>
            <div className="indicadores-stats">
              <div className="stat-item">
                <span className="stat-value">{stats.total}</span>
                <span className="stat-label">Total KPIs</span>
              </div>
              <div className="stat-item on-target">
                <span className="stat-value">{stats.sobreMeta}</span>
                <span className="stat-label">Sobre Meta</span>
              </div>
              <div className="stat-item below-target">
                <span className="stat-value">{stats.bajoMeta}</span>
                <span className="stat-label">Bajo Meta</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{stats.sinMeta}</span>
                <span className="stat-label">Sin Meta</span>
              </div>
            </div>
            <div className="period-selector">
              <Badge variant="info">Marzo 2026</Badge>
              <span className="period-label">Período actual</span>
            </div>
          </CardBody>
        </Card>

        <div className="filter-tabs">
          <button
            className={`filter-tab ${filter === 'todos' ? 'active' : ''}`}
            onClick={() => setFilter('todos')}
          >
            Todos
          </button>
          {(Object.keys(categoriaLabels) as Indicador['categoria'][]).map(cat => (
            <button
              key={cat}
              className={`filter-tab ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {categoriaLabels[cat]}
            </button>
          ))}
        </div>

        <div className="indicadores-grid">
          {filteredIndicadores.map(ind => {
            return (
              <Card key={ind.id} className="indicador-card">
                <CardBody>
                  <div className="indicador-header">
                    <span className="indicador-category">{categoriaLabels[ind.categoria]}</span>
                    <span 
                      className="indicador-tendencia"
                      style={{ color: tendenciaColors[ind.tendencia] }}
                    >
                      {tendenciaIcons[ind.tendencia]}
                    </span>
                  </div>

                  <h3 className="indicador-nombre">{ind.nombre}</h3>
                  <p className="indicador-desc">{ind.descripcion}</p>

                  <div className="indicador-value-section">
                    <div className="indicador-main-value">
                      <span className="value">{ind.valorActual}</span>
                      <span className="unit">{ind.unidad}</span>
                    </div>
                    {ind.valorAnterior !== undefined && (
                      <div className="indicador-comparison">
                        <span className="previous-label">vs. anterior:</span>
                        <span className="previous-value">{ind.valorAnterior} {ind.unidad}</span>
                      </div>
                    )}
                  </div>

                  {ind.meta && (
                    <div className="indicador-meta">
                      <div className="meta-bar">
                        <div 
                          className="meta-fill"
                          style={{ 
                            width: `${Math.min((ind.valorActual / ind.meta) * 100, 100)}%`,
                            backgroundColor: ind.valorActual >= ind.meta ? 'var(--success)' : 'var(--warning)'
                          }}
                        />
                        {ind.meta > ind.valorActual && (
                          <div 
                            className="meta-target" 
                            style={{ left: '100%' }}
                          />
                        )}
                      </div>
                      <div className="meta-labels">
                        <span>Meta: {ind.meta} {ind.unidad}</span>
                        <span className={ind.valorActual >= ind.meta ? 'on-target' : 'below-target'}>
                          {ind.valorActual >= ind.meta ? '✓' : ''}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="indicador-footer">
                    <Badge variant="default" size="sm">{ind.periodo}</Badge>
                  </div>
                </CardBody>
              </Card>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}