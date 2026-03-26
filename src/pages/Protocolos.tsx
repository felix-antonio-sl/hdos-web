import { useState } from 'react';
import { Layout } from '../components/Layout';
import { Card, CardBody } from '../components/Card';
import { Badge } from '../components/Badge';
import { protocolos } from '../data/mockData';
import { CategoriaProtocolo } from '../types';
import './Protocolos.css';

const categoriaLabels: Record<CategoriaProtocolo, string> = {
  ingreso: 'Ingreso',
  telecontrol: 'Telecontrol',
  alta: 'Alta',
  emergencia: 'Emergencia',
  protocolo_general: 'General'
};

const categoriaColors: Record<CategoriaProtocolo, string> = {
  ingreso: 'var(--primary)',
  telecontrol: 'var(--info)',
  alta: 'var(--success)',
  emergencia: 'var(--danger)',
  protocolo_general: 'var(--warning)'
};

export function Protocolos() {
  const [filter, setFilter] = useState<CategoriaProtocolo | 'todos'>('todos');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<string | null>(null);

  let filteredProtocolos = filter === 'todos'
    ? protocolos
    : protocolos.filter(p => p.categoria === filter);

  if (search) {
    const searchLower = search.toLowerCase();
    filteredProtocolos = filteredProtocolos.filter(p => 
      p.nombre.toLowerCase().includes(searchLower) ||
      p.contenido.toLowerCase().includes(searchLower) ||
      p.palabrasClave.some(k => k.toLowerCase().includes(searchLower))
    );
  }

  const selectedProtocolo = selected ? protocolos.find(p => p.id === selected) : null;

  return (
    <Layout title="Protocolos / Cartera Clínica">
      <div className="protocolos">
        <Card className="search-card">
          <CardBody>
            <div className="search-input-wrapper">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input
                type="text"
                className="search-input"
                placeholder="Buscar protocolos..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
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
          {(Object.keys(categoriaLabels) as CategoriaProtocolo[]).map(cat => (
            <button
              key={cat}
              className={`filter-tab ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {categoriaLabels[cat]}
            </button>
          ))}
        </div>

        <div className="protocolos-list">
          {filteredProtocolos.map(protocolo => (
            <Card 
              key={protocolo.id} 
              className={`protocolo-card ${selected === protocolo.id ? 'selected' : ''}`}
              onClick={() => setSelected(selected === protocolo.id ? null : protocolo.id)}
            >
              <CardBody>
                <div className="protocolo-header">
                  <span 
                    className="protocolo-category"
                    style={{ color: categoriaColors[protocolo.categoria] }}
                  >
                    {categoriaLabels[protocolo.categoria]}
                  </span>
                  <Badge variant={protocolo.activo ? 'success' : 'danger'} size="sm">
                    {protocolo.activo ? 'Activo' : 'Inactivo'}
                  </Badge>
                </div>

                <div className="protocolo-title-row">
                  <h3 className="protocolo-nombre">{protocolo.nombre}</h3>
                  <span className="protocolo-codigo">{protocolo.codigo}</span>
                </div>

                <p className="protocolo-desc">{protocolo.descripcion}</p>

                <div className="protocolo-meta">
                  <span className="meta-item">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
                    </svg>
                    v{protocolo.version}
                  </span>
                  <span className="meta-item">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                      <line x1="16" y1="2" x2="16" y2="6"/>
                      <line x1="8" y1="2" x2="8" y2="6"/>
                      <line x1="3" y1="10" x2="21" y2="10"/>
                    </svg>
                    {protocolo.fechaActualizacion}
                  </span>
                  <span className="meta-item">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                      <circle cx="12" cy="7" r="4"/>
                    </svg>
                    {protocolo.responsable}
                  </span>
                </div>

                <div className="protocolo-keywords">
                  {protocolo.palabrasClave.slice(0, 4).map((kw, i) => (
                    <span key={i} className="keyword-tag">{kw}</span>
                  ))}
                </div>

                {selected === protocolo.id && selectedProtocolo && (
                  <div className="protocolo-detail">
                    <div className="detail-section">
                      <pre className="protocolo-contenido">{selectedProtocolo.contenido}</pre>
                    </div>
                    <div className="detail-actions">
                      <button className="action-btn">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                          <polyline points="7 10 12 15 17 10"/>
                          <line x1="12" y1="15" x2="12" y2="3"/>
                        </svg>
                        Descargar PDF
                      </button>
                      <button className="action-btn">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/>
                          <polyline points="16 6 12 2 8 6"/>
                          <line x1="12" y1="2" x2="12" y2="15"/>
                        </svg>
                        Compartir
                      </button>
                    </div>
                  </div>
                )}
              </CardBody>
            </Card>
          ))}
        </div>

        {filteredProtocolos.length === 0 && (
          <Card className="empty-card">
            <CardBody>
              <div className="empty-state">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
                </svg>
                <h3>Sin resultados</h3>
                <p>No se encontraron protocolos para la búsqueda realizada.</p>
              </div>
            </CardBody>
          </Card>
        )}
      </div>
    </Layout>
  );
}