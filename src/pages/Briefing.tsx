import { useState } from 'react';
import { Layout } from '../components/Layout';
import { Card, CardBody } from '../components/Card';
import { Badge } from '../components/Badge';
import { briefingItems, pacientes, routeVehicles, alertas } from '../data/mockData';
import { BriefingItem } from '../types';
import './Briefing.css';

const tipoIcons: Record<BriefingItem['tipo'], JSX.Element> = {
  alerta: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
      <line x1="12" y1="9" x2="12" y2="13"/>
      <line x1="12" y1="17" x2="12.01" y2="17"/>
    </svg>
  ),
  cambio: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="17 1 21 5 17 9"/>
      <path d="M3 11V9a4 4 0 0 1 4-4h14"/>
      <polyline points="7 23 3 19 7 15"/>
      <path d="M21 13v2a4 4 0 0 1-4 4H3"/>
    </svg>
  ),
  informacion: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10"/>
      <line x1="12" y1="16" x2="12" y2="12"/>
      <line x1="12" y1="8" x2="12.01" y2="8"/>
    </svg>
  ),
  recordatorio: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12 6 12 12 16 14"/>
    </svg>
  ),
  estadistica: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="18" y1="20" x2="18" y2="10"/>
      <line x1="12" y1="20" x2="12" y2="4"/>
      <line x1="6" y1="20" x2="6" y2="14"/>
    </svg>
  )
};

const prioridadColors: Record<BriefingItem['prioridad'], string> = {
  alta: 'var(--danger)',
  media: 'var(--warning)',
  baja: 'var(--info)'
};

export function Briefing() {
  const [filter, setFilter] = useState<BriefingItem['categoria'] | 'todos'>('todos');

  const filteredItems = filter === 'todos'
    ? briefingItems
    : briefingItems.filter(item => item.categoria === filter);

  const stats = {
    pacientesActivos: pacientes.filter(p => p.episodios.some(e => e.estado === 'activo')).length,
    enAlerta: pacientes.filter(p => p.boardStage === 'en_alerta').length,
    telecontrolHoy: pacientes.filter(p => p.boardStage === 'telecontrol_hoy').length,
    rutasActivas: routeVehicles.filter(v => v.pacientes.length > 0).length,
    alertasNoLeidas: alertas.filter(a => !a.leida).length
  };

  const groupedByPriority = {
    alta: filteredItems.filter(i => i.prioridad === 'alta'),
    media: filteredItems.filter(i => i.prioridad === 'media'),
    baja: filteredItems.filter(i => i.prioridad === 'baja')
  };

  return (
    <Layout title="Briefing Matinal">
      <div className="briefing">
        <Card className="briefing-header-card">
          <CardBody>
            <div className="briefing-date">
              <div className="date-display">
                <span className="date-day">{new Date().toLocaleDateString('es-CL', { weekday: 'long' })}</span>
                <span className="date-full">
                  {new Date().toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric' })}
                </span>
              </div>
              <div className="time-display">
                <span className="time-value">{new Date().toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' })}</span>
                <span className="time-label">Hora local</span>
              </div>
            </div>
          </CardBody>
        </Card>

        <div className="briefing-stats">
          <div className="stat-box">
            <span className="stat-number">{stats.pacientesActivos}</span>
            <span className="stat-desc">Pacientes Activos</span>
          </div>
          <div className="stat-box alert">
            <span className="stat-number">{stats.enAlerta}</span>
            <span className="stat-desc">En Alerta</span>
          </div>
          <div className="stat-box">
            <span className="stat-number">{stats.telecontrolHoy}</span>
            <span className="stat-desc">Telecontrol Hoy</span>
          </div>
          <div className="stat-box">
            <span className="stat-number">{stats.rutasActivas}</span>
            <span className="stat-desc">Rutas Activas</span>
          </div>
        </div>

        <div className="filter-tabs">
          <button
            className={`filter-tab ${filter === 'todos' ? 'active' : ''}`}
            onClick={() => setFilter('todos')}
          >
            Todos
          </button>
          {(['censo', 'rutas', 'telecontrol', 'equipamiento', 'personal', 'general'] as const).map(cat => (
            <button
              key={cat}
              className={`filter-tab ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        <div className="briefing-sections">
          {groupedByPriority.alta.length > 0 && (
            <div className="briefing-section">
              <h3 className="section-title priority-alta">
                <span className="priority-dot" style={{ backgroundColor: prioridadColors.alta }} />
                Prioridad Alta
              </h3>
              <div className="items-list">
                {groupedByPriority.alta.map(item => (
                  <BriefingCard key={item.id} item={item} icon={tipoIcons[item.tipo]} />
                ))}
              </div>
            </div>
          )}

          {groupedByPriority.media.length > 0 && (
            <div className="briefing-section">
              <h3 className="section-title priority-media">
                <span className="priority-dot" style={{ backgroundColor: prioridadColors.media }} />
                Prioridad Media
              </h3>
              <div className="items-list">
                {groupedByPriority.media.map(item => (
                  <BriefingCard key={item.id} item={item} icon={tipoIcons[item.tipo]} />
                ))}
              </div>
            </div>
          )}

          {groupedByPriority.baja.length > 0 && (
            <div className="briefing-section">
              <h3 className="section-title priority-baja">
                <span className="priority-dot" style={{ backgroundColor: prioridadColors.baja }} />
                Informativo
              </h3>
              <div className="items-list">
                {groupedByPriority.baja.map(item => (
                  <BriefingCard key={item.id} item={item} icon={tipoIcons[item.tipo]} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

interface BriefingCardProps {
  item: BriefingItem;
  icon: JSX.Element;
}

function BriefingCard({ item, icon }: BriefingCardProps) {
  return (
    <Card className="briefing-card">
      <CardBody>
        <div className="briefing-card-header">
          <span className="item-icon" style={{ color: prioridadColors[item.prioridad] }}>
            {icon}
          </span>
          <div className="item-info">
            <span className="item-title">{item.titulo}</span>
            {item.hora && (
              <span className="item-time">{item.hora}</span>
            )}
          </div>
          <Badge variant="default" size="sm">{item.categoria}</Badge>
        </div>
        <p className="item-desc">{item.descripcion}</p>
        {item.detalle && (
          <p className="item-detalle">{item.detalle}</p>
        )}
        {item.responsable && (
          <div className="item-responsable">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
            <span>{item.responsable}</span>
          </div>
        )}
      </CardBody>
    </Card>
  );
}