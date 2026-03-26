import { useState, DragEvent } from 'react';
import { Layout } from '../components/Layout';
import { Badge } from '../components/Badge';
import { pacientes as initialPacientes, routeVehicles } from '../data/mockData';
import { Paciente, MacroZona, RouteVehicle } from '../types';
import { getRiesgoLabel, getUrgenciaLabel, getMacroZonaLabel } from '../utils/helpers';
import { GeorefMap } from '../components/GeorefMap';
import './Routes.css';

export function Routes() {
  const [pacientes, setPacientes] = useState<Paciente[]>(initialPacientes);
  const [vehicles, setVehicles] = useState<RouteVehicle[]>(routeVehicles);
  const [draggedCard, setDraggedCard] = useState<string | null>(null);
  const [dragOverZone, setDragOverZone] = useState<MacroZona | null>(null);
  const [activeTab, setActiveTab] = useState<'board' | 'map'>('board');
  const [selectedVehicle, setSelectedVehicle] = useState<MacroZona | null>(null);

  const unassignedPatients = pacientes.filter(p => !p.routeAssignment?.assigned);

  const getPatientsByVehicle = (vehicle: RouteVehicle) => {
    return pacientes.filter(p => p.routeAssignment?.macroZona === vehicle.macroZona && p.routeAssignment?.assigned);
  };

  const handleDragStart = (e: DragEvent<HTMLDivElement>, pacienteId: string) => {
    setDraggedCard(pacienteId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>, zone: MacroZona) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverZone(zone);
  };

  const handleDragLeave = () => {
    setDragOverZone(null);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>, zone: MacroZona) => {
    e.preventDefault();
    if (draggedCard) {
      setPacientes(prev => prev.map(p => 
        p.id === draggedCard ? { 
          ...p, 
          routeAssignment: { macroZona: zone, assigned: true, orden: getPatientsByVehicle(vehicles.find(v => v.macroZona === zone)!).length + 1 }
        } : p
      ));
      setVehicles(prev => prev.map(v => 
        v.macroZona === zone ? { ...v, pacientes: [...v.pacientes.filter(id => id !== draggedCard), draggedCard] } : v
      ));
    }
    setDraggedCard(null);
    setDragOverZone(null);
  };

  const handleRemoveFromRoute = (pacienteId: string) => {
    setPacientes(prev => prev.map(p => 
      p.id === pacienteId ? { ...p, routeAssignment: { macroZona: undefined, assigned: false, orden: undefined } } : p
    ));
    setVehicles(prev => prev.map(v => ({
      ...v,
      pacientes: v.pacientes.filter(id => id !== pacienteId)
    })));
  };

  const handleDragEnd = () => {
    setDraggedCard(null);
    setDragOverZone(null);
  };

  return (
    <Layout title="Rutas y Georreferenciación">
      <div className="routes-page">
        <div className="routes-toolbar">
          <div className="tab-toggle">
            <button 
              className={`tab-btn ${activeTab === 'board' ? 'active' : ''}`}
              onClick={() => setActiveTab('board')}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z"/>
              </svg>
              Planificación
            </button>
            <button 
              className={`tab-btn ${activeTab === 'map' ? 'active' : ''}`}
              onClick={() => setActiveTab('map')}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/>
                <line x1="8" y1="2" x2="8" y2="18"/>
                <line x1="16" y1="6" x2="16" y2="22"/>
              </svg>
              Mapa
            </button>
          </div>
          <div className="toolbar-info">
            <span className="info-item">
              <strong>{pacientes.filter(p => p.routeAssignment?.assigned).length}</strong> asignados
            </span>
            <span className="info-item unassigned">
              <strong>{unassignedPatients.length}</strong> sin asignar
            </span>
          </div>
        </div>

        {activeTab === 'board' ? (
          <div className="routes-board">
            <div className="unassigned-pool">
              <div className="pool-header">
                <h3>Pacientes Sin Asignar</h3>
                <Badge variant={unassignedPatients.length > 0 ? 'warning' : 'success'}>
                  {unassignedPatients.length}
                </Badge>
              </div>
              <div className="pool-content">
                {unassignedPatients.map(paciente => (
                  <RoutePatientCard
                    key={paciente.id}
                    paciente={paciente}
                    onDragStart={handleDragStart}
                    onDragEnd={handleDragEnd}
                    isDragging={draggedCard === paciente.id}
                    compact
                    onRemove={() => {}}
                  />
                ))}
                {unassignedPatients.length === 0 && (
                  <div className="pool-empty">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    <span>Todos los pacientes asignados</span>
                  </div>
                )}
              </div>
            </div>

            <div className="routes-columns">
              {vehicles.map(vehicle => (
                <div 
                  key={vehicle.id}
                  className={`route-column ${dragOverZone === vehicle.macroZona ? 'drag-over' : ''}`}
                  onDragOver={(e) => handleDragOver(e, vehicle.macroZona)}
                  onDragLeave={handleDragLeave}
                  onDrop={(e) => handleDrop(e, vehicle.macroZona)}
                >
                  <div className="route-header" style={{ borderLeftColor: vehicle.color }}>
                    <div className="route-title">
                      <span className="route-name">{vehicle.nombre}</span>
                      <span className="route-zone" style={{ color: vehicle.color }}>
                        {getMacroZonaLabel(vehicle.macroZona).text}
                      </span>
                    </div>
                    <Badge variant={vehicle.macroZona === 'rural' ? 'warning' : vehicle.macroZona === 'urbana' ? 'info' : 'success'}>
                      {vehicle.pacientes.length} visitas
                    </Badge>
                  </div>

                  <div className="route-meta">
                    <div className="meta-item">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10"/>
                        <polyline points="12 6 12 12 16 14"/>
                      </svg>
                      <span>{vehicle.metricas.duracionMinutos} min</span>
                    </div>
                    <div className="meta-item">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                        <circle cx="12" cy="10" r="3"/>
                      </svg>
                      <span>{vehicle.metricas.kmRecorrido} km</span>
                    </div>
                    <div className="meta-item urgency">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                      </svg>
                      <span>{vehicle.metricas.urgenciaLoad} urg.</span>
                    </div>
                  </div>

                  <div className="route-content">
                    {vehicle.pacientes.map(pacienteId => {
                      const paciente = pacientes.find(p => p.id === pacienteId);
                      if (!paciente) return null;
                      return (
                        <RoutePatientCard
                          key={paciente.id}
                          paciente={paciente}
                          onDragStart={handleDragStart}
                          onDragEnd={handleDragEnd}
                          isDragging={draggedCard === paciente.id}
                          showRemove
                          onRemove={() => handleRemoveFromRoute(paciente.id)}
                        />
                      );
                    })}
                    {vehicle.pacientes.length === 0 && (
                      <div className="route-empty">
                        <span>Arrastrar pacientes aquí</span>
                      </div>
                    )}
                  </div>

                  <div className="route-footer">
                    <span className="vehicle-info">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="1" y="3" width="15" height="13"/>
                        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
                        <circle cx="5.5" cy="18.5" r="2.5"/>
                        <circle cx="18.5" cy="18.5" r="2.5"/>
                      </svg>
                      {vehicle.vehiculo}
                    </span>
                    <span className="driver-info">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                        <circle cx="12" cy="7" r="4"/>
                      </svg>
                      {vehicle.conductor}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="routes-map">
            <div className="map-sidebar">
              <h3>Macrozonas</h3>
              <div className="zone-list">
                {vehicles.map(vehicle => (
                  <button
                    key={vehicle.id}
                    className={`zone-item ${selectedVehicle === vehicle.macroZona ? 'active' : ''}`}
                    onClick={() => setSelectedVehicle(selectedVehicle === vehicle.macroZona ? null : vehicle.macroZona)}
                    style={{ borderLeftColor: vehicle.color }}
                  >
                    <div className="zone-info">
                      <span className="zone-name">{vehicle.nombre}</span>
                      <span className="zone-meta">{vehicle.metricas.visitasEstimadas} visitas • {vehicle.metricas.kmRecorrido} km</span>
                    </div>
                    <Badge variant={vehicle.macroZona === 'rural' ? 'warning' : vehicle.macroZona === 'urbana' ? 'info' : 'success'}>
                      {getMacroZonaLabel(vehicle.macroZona).text}
                    </Badge>
                  </button>
                ))}
              </div>
            </div>
            <div className="map-container">
              <GeorefMap 
                pacientes={pacientes.filter(p => p.routeAssignment?.assigned)} 
                vehicles={vehicles}
                selectedZone={selectedVehicle}
              />
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

interface RoutePatientCardProps {
  paciente: Paciente;
  onDragStart: (e: DragEvent<HTMLDivElement>, id: string) => void;
  onDragEnd: () => void;
  isDragging: boolean;
  compact?: boolean;
  showRemove?: boolean;
  onRemove: () => void;
}

function RoutePatientCard({ paciente, onDragStart, onDragEnd, isDragging, compact, showRemove, onRemove }: RoutePatientCardProps) {
  const riesgo = getRiesgoLabel(paciente.riesgo || 'bajo');
  const urgencia = getUrgenciaLabel(paciente.urgencia || 'programada');

  return (
    <div
      className={`route-card ${isDragging ? 'dragging' : ''} ${compact ? 'compact' : ''}`}
      draggable
      onDragStart={(e) => onDragStart(e, paciente.id)}
      onDragEnd={onDragEnd}
      onClick={() => !compact && window.open(`/paciente/${paciente.id}`, '_blank')}
    >
      <div className="route-card-header">
        <div className="patient-avatar-xs">
          {paciente.nombre.split(' ').map((n: string) => n[0]).slice(0, 2).join('')}
        </div>
        <div className="route-card-info">
          <span className="patient-name">{paciente.nombre}</span>
          <span className="patient-rut">{paciente.rut}</span>
        </div>
        <div className={`risk-dot risk-${paciente.riesgo || 'bajo'}`} />
      </div>

      {!compact && (
        <>
          <div className="route-card-body">
            <div className="route-card-row">
              <span className="label">Dirección</span>
              <span className="value">{paciente.domicilio?.direccion}, {paciente.domicilio?.localidad}</span>
            </div>
            <div className="route-card-row">
              <span className="label">Ventana</span>
              <span className="value mono">{paciente.timeWindow?.inicio} - {paciente.timeWindow?.fin}</span>
            </div>
          </div>

          <div className="route-card-badges">
            <span className="badge" style={{ color: riesgo.color }}>
              <svg width="8" height="8" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>
              {riesgo.text}
            </span>
            <span className="badge" style={{ color: urgencia.color }}>
              {urgencia.text}
            </span>
          </div>

          {showRemove && (
            <button className="remove-btn" onClick={(e) => { e.stopPropagation(); onRemove(); }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          )}
        </>
      )}
    </div>
  );
}