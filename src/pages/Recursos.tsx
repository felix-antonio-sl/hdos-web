import { useState } from 'react';
import { Layout } from '../components/Layout';
import { Card, CardBody } from '../components/Card';
import { recursos } from '../data/mockData';
import { TipoRecurso, EstadoRecurso } from '../types';
import './Recursos.css';

const tipoLabels: Record<TipoRecurso, string> = {
  equipo: 'Equipo',
  insumo: 'Insumo',
  vehiculo: 'Vehículo',
  oxigeno: 'Oxígeno',
  medicamento: 'Medicamento'
};

const tipoIcons: Record<TipoRecurso, JSX.Element> = {
  equipo: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
    </svg>
  ),
  insumo: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
    </svg>
  ),
  vehiculo: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="1" y="3" width="15" height="13"/>
      <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
      <circle cx="5.5" cy="18.5" r="2.5"/>
      <circle cx="18.5" cy="18.5" r="2.5"/>
    </svg>
  ),
  oxigeno: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 8v8"/>
      <path d="M8 12h8"/>
    </svg>
  ),
  medicamento: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M10.5 20.5L10.5 3.5C10.5 3.5 12.5 2 14 2C15.5 2 17.5 3.5 17.5 3.5L17.5 20.5C17.5 20.5 15.5 22 14 22C12.5 22 10.5 20.5 10.5 20.5Z"/>
      <path d="M6.5 9.5L6.5 17.5C6.5 17.5 4.5 19 3 19C1.5 19 3.5 17.5 3.5 17.5L3.5 9.5C3.5 9.5 1.5 8 3 8C4.5 8 6.5 9.5 6.5 9.5Z"/>
    </svg>
  )
};

const estadoColors: Record<EstadoRecurso, string> = {
  disponible: 'var(--success)',
  en_uso: 'var(--warning)',
  mantenimiento: 'var(--danger)',
  agotado: 'var(--danger)'
};

export function Recursos() {
  const [filter, setFilter] = useState<TipoRecurso | 'todos'>('todos');

  const filteredRecursos = filter === 'todos'
    ? recursos
    : recursos.filter(r => r.tipo === filter);

  const stats = {
    total: recursos.length,
    disponibles: recursos.filter(r => r.estado === 'disponible').length,
    enUso: recursos.filter(r => r.estado === 'en_uso').length,
    necesitaAtencion: recursos.filter(r => r.estado === 'mantenimiento' || r.estado === 'agotado').length
  };

  return (
    <Layout title="Recursos / Equipamiento">
      <div className="recursos">
        <Card className="stats-card">
          <CardBody>
            <div className="recursos-stats">
              <div className="stat-item">
                <span className="stat-value">{stats.total}</span>
                <span className="stat-label">Total Items</span>
              </div>
              <div className="stat-item available">
                <span className="stat-value">{stats.disponibles}</span>
                <span className="stat-label">Disponibles</span>
              </div>
              <div className="stat-item in-use">
                <span className="stat-value">{stats.enUso}</span>
                <span className="stat-label">En Uso</span>
              </div>
              <div className="stat-item alert">
                <span className="stat-value">{stats.necesitaAtencion}</span>
                <span className="stat-label">Requiere Atención</span>
              </div>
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
          {(Object.keys(tipoLabels) as TipoRecurso[]).map(tipo => (
            <button
              key={tipo}
              className={`filter-tab ${filter === tipo ? 'active' : ''}`}
              onClick={() => setFilter(tipo)}
            >
              {tipoLabels[tipo]}
            </button>
          ))}
        </div>

        <div className="recursos-grid">
          {filteredRecursos.map(recurso => (
            <Card key={recurso.id} className="recurso-card">
              <CardBody>
                <div className="recurso-header">
                  <span className="recurso-icon" style={{ color: estadoColors[recurso.estado] }}>
                    {tipoIcons[recurso.tipo]}
                  </span>
                  <span 
                    className="recurso-status" 
                    style={{ backgroundColor: `${estadoColors[recurso.estado]}20`, color: estadoColors[recurso.estado] }}
                  >
                    {recurso.estado.replace('_', ' ')}
                  </span>
                </div>

                <h3 className="recurso-nombre">{recurso.nombre}</h3>

                <div className="recurso-cantidad">
                  <div className="cantidad-bar">
                    <div 
                      className="cantidad-fill" 
                      style={{ 
                        width: `${(recurso.cantidadDisponible / recurso.cantidadTotal) * 100}%`,
                        backgroundColor: recurso.cantidadDisponible / recurso.cantidadTotal < 0.3 ? 'var(--danger)' : 'var(--success)'
                      }} 
                    />
                  </div>
                  <span className="cantidad-text">
                    {recurso.cantidadDisponible} <span className="cantidad-total">/ {recurso.cantidadTotal}</span>
                  </span>
                </div>

                {recurso.ubicacion && (
                  <div className="recurso-ubicacion">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                    <span>{recurso.ubicacion}</span>
                  </div>
                )}

                {recurso.proximoMantimiento && (
                  <div className="recurso-mantenimiento">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"/>
                      <polyline points="12 6 12 12 16 14"/>
                    </svg>
                    <span>Próximo mant.: {recurso.proximoMantimiento}</span>
                  </div>
                )}

                {recurso.observaciones && (
                  <p className="recurso-obs">{recurso.observaciones}</p>
                )}
              </CardBody>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
}