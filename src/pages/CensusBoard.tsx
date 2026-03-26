import { useState, DragEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { pacientes as initialPacientes } from '../data/mockData';
import { Paciente, BoardStage } from '../types';
import { calcularEdad, getBoardStageLabel, getRiesgoLabel, getModalidadLabel, getUrgenciaLabel } from '../utils/helpers';
import './CensusBoard.css';

const BOARD_STAGES: { id: BoardStage; label: string }[] = [
  { id: 'ingreso_pendiente', label: 'Ingreso Pendiente' },
  { id: 'estable', label: 'Hospitalizados Estables' },
  { id: 'en_alerta', label: 'En Alerta' },
  { id: 'telecontrol_hoy', label: 'Telecontrol Hoy' },
  { id: 'alta_probable', label: 'Alta Probable' },
];

export function CensusBoard() {
  const navigate = useNavigate();
  const [pacientes, setPacientes] = useState<Paciente[]>(initialPacientes);
  const [draggedCard, setDraggedCard] = useState<string | null>(null);
  const [dragOverColumn, setDragOverColumn] = useState<BoardStage | null>(null);
  const [viewMode, setViewMode] = useState<'board' | 'list'>('board');

  const getPacientesByStage = (stage: BoardStage) => {
    return pacientes.filter(p => p.boardStage === stage);
  };

  const handleDragStart = (e: DragEvent<HTMLDivElement>, pacienteId: string) => {
    setDraggedCard(pacienteId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>, stage: BoardStage) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverColumn(stage);
  };

  const handleDragLeave = () => {
    setDragOverColumn(null);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>, stage: BoardStage) => {
    e.preventDefault();
    if (draggedCard) {
      setPacientes(prev => prev.map(p => 
        p.id === draggedCard ? { ...p, boardStage: stage } : p
      ));
    }
    setDraggedCard(null);
    setDragOverColumn(null);
  };

  const handleDragEnd = () => {
    setDraggedCard(null);
    setDragOverColumn(null);
  };

  return (
    <Layout title="Censo - Vista Board">
      <div className="census-board">
        <div className="board-toolbar">
          <div className="view-toggle">
            <button 
              className={`view-btn ${viewMode === 'board' ? 'active' : ''}`}
              onClick={() => setViewMode('board')}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="7" height="7"/>
                <rect x="14" y="3" width="7" height="7"/>
                <rect x="3" y="14" width="7" height="7"/>
                <rect x="14" y="14" width="7" height="7"/>
              </svg>
              Board
            </button>
            <button 
              className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="8" y1="6" x2="21" y2="6"/>
                <line x1="8" y1="12" x2="21" y2="12"/>
                <line x1="8" y1="18" x2="21" y2="18"/>
                <line x1="3" y1="6" x2="3.01" y2="6"/>
                <line x1="3" y1="12" x2="3.01" y2="12"/>
                <line x1="3" y1="18" x2="3.01" y2="18"/>
              </svg>
              Lista
            </button>
          </div>
          <div className="board-stats">
            <span className="stat-item">
              <strong>{pacientes.length}</strong> pacientes
            </span>
            <span className="stat-item alert-count">
              <strong>{pacientes.filter(p => p.boardStage === 'en_alerta').length}</strong> en alerta
            </span>
          </div>
          <Button 
            variant="primary" 
            size="sm"
            onClick={() => navigate('/telecontrol')}
          >
            Telecontrol
          </Button>
        </div>

        {viewMode === 'board' ? (
          <div className="board-columns">
            {BOARD_STAGES.map(stage => {
              const stagePatients = getPacientesByStage(stage.id);
              const stageInfo = getBoardStageLabel(stage.id);
              return (
                <div 
                  key={stage.id}
                  className={`board-column ${dragOverColumn === stage.id ? 'drag-over' : ''}`}
                  onDragOver={(e) => handleDragOver(e, stage.id)}
                  onDragLeave={handleDragLeave}
                  onDrop={(e) => handleDrop(e, stage.id)}
                >
                  <div className="column-header">
                    <div className="column-title" style={{ borderLeftColor: stageInfo.color }}>
                      <span className="column-label">{stageInfo.text}</span>
                      <Badge variant={stage.id === 'en_alerta' ? 'danger' : stage.id === 'telecontrol_hoy' ? 'info' : 'default'}>
                        {stagePatients.length}
                      </Badge>
                    </div>
                  </div>
                  <div className="column-content">
                    {stagePatients.map(paciente => (
                      <PatientBoardCard
                        key={paciente.id}
                        paciente={paciente}
                        onDragStart={handleDragStart}
                        onDragEnd={handleDragEnd}
                        isDragging={draggedCard === paciente.id}
                        onClick={() => navigate(`/paciente/${paciente.id}`)}
                      />
                    ))}
                    {stagePatients.length === 0 && (
                      <div className="column-empty">
                        <span>Sin pacientes</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="board-list">
            {pacientes.map(paciente => (
              <PatientListCard
                key={paciente.id}
                paciente={paciente}
                onClick={() => navigate(`/paciente/${paciente.id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}

interface PatientCardProps {
  paciente: Paciente;
  onDragStart: (e: DragEvent<HTMLDivElement>, id: string) => void;
  onDragEnd: () => void;
  isDragging: boolean;
  onClick: () => void;
}

function PatientBoardCard({ paciente, onDragStart, onDragEnd, isDragging, onClick }: PatientCardProps) {
  const episodioActivo = paciente.episodios.find(e => e.estado === 'activo');
  const riesgo = getRiesgoLabel(paciente.riesgo || 'bajo');
  const modalidad = getModalidadLabel(paciente.modalidadSeguimiento || 'presencial');
  const urgencia = getUrgenciaLabel(paciente.urgencia || 'programada');

  return (
    <div
      className={`board-card ${isDragging ? 'dragging' : ''}`}
      draggable
      onDragStart={(e) => onDragStart(e, paciente.id)}
      onDragEnd={onDragEnd}
      onClick={onClick}
    >
      <div className="card-header">
        <div className="patient-avatar-sm">
          {paciente.nombre.split(' ').map(n => n[0]).slice(0, 2).join('')}
        </div>
        <div className="patient-title">
          <span className="patient-name">{paciente.nombre}</span>
          <span className="patient-rut">{paciente.rut}</span>
        </div>
        <div className={`risk-indicator risk-${paciente.riesgo || 'bajo'}`} />
      </div>

      <div className="card-body">
        <div className="card-row">
          <span className="card-label">Episodio</span>
          <span className="card-value mono">{episodioActivo?.codigo}</span>
        </div>
        <div className="card-row">
          <span className="card-label">Diagnóstico</span>
          <span className="card-value">{paciente.diagnosticoResumido || episodioActivo?.motivoConsulta?.slice(0, 30)}</span>
        </div>
        <div className="card-row">
          <span className="card-label">Localidad</span>
          <span className="card-value">{paciente.domicilio?.localidad}</span>
        </div>
      </div>

      <div className="card-footer">
        <div className="card-badges">
          <span className="badge-item" style={{ color: riesgo.color }}>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="12" r="10"/>
            </svg>
            {riesgo.text}
          </span>
          <span className="badge-item" style={{ color: modalidad.color }}>
            {modalidad.text}
          </span>
          <span className="badge-item" style={{ color: urgencia.color }}>
            {urgencia.text}
          </span>
        </div>
        {paciente.nextAction && (
          <div className="card-action">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
            {paciente.nextAction}
          </div>
        )}
      </div>

      <div className="card-drag-handle">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="9" cy="5" r="1"/><circle cx="15" cy="5" r="1"/>
          <circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/>
          <circle cx="9" cy="19" r="1"/><circle cx="15" cy="19" r="1"/>
        </svg>
      </div>
    </div>
  );
}

interface PatientListCardProps {
  paciente: Paciente;
  onClick: () => void;
}

function PatientListCard({ paciente, onClick }: PatientListCardProps) {
  const episodioActivo = paciente.episodios.find(e => e.estado === 'activo');
  const stageInfo = getBoardStageLabel(paciente.boardStage || 'ingreso_pendiente');
  const riesgo = getRiesgoLabel(paciente.riesgo || 'bajo');

  return (
    <div className="list-card" onClick={onClick}>
      <div className="list-card-main">
        <div className="patient-avatar-sm">
          {paciente.nombre.split(' ').map(n => n[0]).slice(0, 2).join('')}
        </div>
        <div className="list-card-info">
          <div className="list-card-header">
            <span className="patient-name">{paciente.nombre}</span>
            <span className={`risk-indicator risk-${paciente.riesgo || 'bajo'}`} />
          </div>
          <div className="list-card-meta">
            <span>{paciente.rut}</span>
            <span>•</span>
            <span>{calcularEdad(paciente.fechaNacimiento)} años</span>
            <span>•</span>
            <span className="mono">{episodioActivo?.codigo}</span>
          </div>
          <div className="list-card-diagnosis">
            {paciente.diagnosticoResumido || episodioActivo?.motivoConsulta}
          </div>
        </div>
      </div>
      <div className="list-card-status">
        <div className="status-badge" style={{ backgroundColor: stageInfo.bgColor, color: stageInfo.color }}>
          {stageInfo.text}
        </div>
        <div className="list-card-badges">
          <span style={{ color: riesgo.color }}>{riesgo.text}</span>
          <span>{paciente.domicilio?.localidad}</span>
        </div>
        <div className="list-card-action">
          {paciente.nextAction}
        </div>
      </div>
    </div>
  );
}