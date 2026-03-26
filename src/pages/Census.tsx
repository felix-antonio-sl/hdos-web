import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { PatientCard } from '../components/PatientCard';
import { Button } from '../components/Button';
import { pacientes } from '../data/mockData';
import './Census.css';

type FilterType = 'todos' | 'hospitalizado' | 'ambulatorio' | 'urgencia';

export function Census() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<FilterType>('todos');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPacientes = pacientes
    .filter(p => p.episodios.some(e => e.estado === 'activo'))
    .filter(p => {
      if (filter === 'todos') return true;
      return p.episodios.some(e => e.estado === 'activo' && e.tipo === filter);
    })
    .filter(p => {
      if (!searchQuery) return true;
      const query = searchQuery.toLowerCase();
      return (
        p.nombre.toLowerCase().includes(query) ||
        p.rut.includes(query) ||
        p.episodios.some(e => e.codigo.toLowerCase().includes(query))
      );
    });

  const getConsentStats = () => {
    const stats = { otorgado: 0, pendiente: 0, rechazado: 0 };
    filteredPacientes.forEach(p => {
      if (p.consentimiento.estado === 'otorgado') stats.otorgado++;
      else if (p.consentimiento.estado === 'pendiente') stats.pendiente++;
      else stats.rechazado++;
    });
    return stats;
  };

  const stats = getConsentStats();

  return (
    <Layout title="Censo de Pacientes">
      <div className="census">
        <div className="census-header">
          <div className="search-box">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/>
              <path d="M21 21l-4.35-4.35"/>
            </svg>
            <input
              type="text"
              placeholder="Buscar por nombre, RUT o código..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
          
          <div className="filter-tabs">
            <button
              className={`filter-tab ${filter === 'todos' ? 'active' : ''}`}
              onClick={() => setFilter('todos')}
            >
              Todos
            </button>
            <button
              className={`filter-tab ${filter === 'hospitalizado' ? 'active' : ''}`}
              onClick={() => setFilter('hospitalizado')}
            >
              Hosp.
            </button>
            <button
              className={`filter-tab ${filter === 'ambulatorio' ? 'active' : ''}`}
              onClick={() => setFilter('ambulatorio')}
            >
              Ambul.
            </button>
            <button
              className={`filter-tab ${filter === 'urgencia' ? 'active' : ''}`}
              onClick={() => setFilter('urgencia')}
            >
              Urg.
            </button>
          </div>
        </div>

        <div className="consent-stats">
          <div className="consent-stat consent-otorgado">
            <span className="consent-stat-value">{stats.otorgado}</span>
            <span className="consent-stat-label">Consent.</span>
          </div>
          <div className="consent-stat consent-pendiente">
            <span className="consent-stat-value">{stats.pendiente}</span>
            <span className="consent-stat-label">Pendiente</span>
          </div>
          <div className="consent-stat consent-rechazado">
            <span className="consent-stat-value">{stats.rechazado}</span>
            <span className="consent-stat-label">Rechazado</span>
          </div>
        </div>

        <div className="patient-list">
          {filteredPacientes.length === 0 ? (
            <div className="empty-state">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <line x1="17" y1="11" x2="23" y2="11"/>
              </svg>
              <p>No se encontraron pacientes</p>
            </div>
          ) : (
            filteredPacientes.map(paciente => (
              <PatientCard
                key={paciente.id}
                paciente={paciente}
                onClick={() => navigate(`/paciente/${paciente.id}`)}
              />
            ))
          )}
        </div>

        <div className="census-footer">
          <Button 
            variant="primary" 
            fullWidth
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 10l4.553-2.276A1 1 0 0 1 21 8.618v6.764a1 1 0 0 1-1.447.894L15 14M5 18h8a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2z"/>
              </svg>
            }
            onClick={() => navigate('/telecontrol')}
          >
            Iniciar Teleatención
          </Button>
        </div>
      </div>
    </Layout>
  );
}