import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Card, CardBody } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { pacientes, profesionalActual } from '../data/mockData';
import { calcularEdad } from '../utils/helpers';
import './Registro.css';

const registroTemplates = [
  { id: 't1', tipo: 'nota', label: 'Nota de Evolución' },
  { id: 't2', tipo: 'signos', label: 'Signos Vitales' },
  { id: 't3', tipo: 'medicacion', label: 'Administración Medicación' },
  { id: 't4', tipo: 'curacion', label: 'Curación' },
  { id: 't5', tipo: 'muestra', label: 'Toma de Muestras' },
  { id: 't6', tipo: 'interconsulta', label: 'Interconsulta' }
];

export function Registro() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'pacientes' | 'nuevo'>('pacientes');
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);
  const [registroTipo, setRegistroTipo] = useState<string | null>(null);

  const pacientesActivos = pacientes.filter(p => p.episodios.some(e => e.estado === 'activo'));

  const handleSelectPatient = (patientId: string) => {
    setSelectedPatient(patientId);
    setActiveTab('nuevo');
  };

  const handleStartRegistro = (tipoId: string) => {
    setRegistroTipo(tipoId);
  };

  return (
    <Layout title="Registro Móvil">
      <div className="registro">
        <Card className="registro-header-card">
          <CardBody>
            <div className="registro-user">
              <div className="user-avatar">
                {profesionalActual.nombre.split(' ').map(n => n[0]).slice(0, 2).join('')}
              </div>
              <div className="user-info">
                <span className="user-name">{profesionalActual.nombre}</span>
                <span className="user-rol">{profesionalActual.rol}</span>
              </div>
              <div className="registro-time">
                <span className="time-value">{new Date().toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' })}</span>
                <Badge variant="success" size="sm">En turno</Badge>
              </div>
            </div>
          </CardBody>
        </Card>

        <div className="tab-toggle">
          <button
            className={`tab-btn ${activeTab === 'pacientes' ? 'active' : ''}`}
            onClick={() => setActiveTab('pacientes')}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
            </svg>
            Pacientes
          </button>
          <button
            className={`tab-btn ${activeTab === 'nuevo' ? 'active' : ''}`}
            onClick={() => setActiveTab('nuevo')}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="12" y1="18" x2="12" y2="12"/>
              <line x1="9" y1="15" x2="15" y2="15"/>
            </svg>
            Nuevo Registro
          </button>
        </div>

        {activeTab === 'pacientes' ? (
          <div className="pacientes-list">
            <p className="list-hint">Seleccione un paciente para crear un registro clínico móvil:</p>
            {pacientesActivos.map(paciente => (
              <Card 
                key={paciente.id} 
                className="paciente-card"
                onClick={() => handleSelectPatient(paciente.id)}
              >
                <CardBody>
                  <div className="paciente-main">
                    <div className="paciente-avatar">
                      {paciente.nombre.split(' ').map(n => n[0]).slice(0, 2).join('')}
                    </div>
                    <div className="paciente-info">
                      <span className="paciente-name">{paciente.nombre}</span>
                      <span className="paciente-rut">{paciente.rut} • {calcularEdad(paciente.fechaNacimiento)} años</span>
                      <span className="paciente-diagnostico">{paciente.diagnosticoResumido || paciente.episodios[0]?.motivoConsulta}</span>
                    </div>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="9 18 15 12 9 6"/>
                    </svg>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        ) : (
          <div className="registro-new">
            {selectedPatient ? (
              <>
                <Card className="selected-patient-card">
                  <CardBody>
                    {(() => {
                      const paciente = pacientes.find(p => p.id === selectedPatient);
                      return paciente ? (
                        <div className="patient-summary">
                          <span className="patient-name">{paciente.nombre}</span>
                          <span className="patient-rut">{paciente.rut}</span>
                          <Badge variant="info">{paciente.diagnosticoResumido}</Badge>
                        </div>
                      ) : null;
                    })()}
                  </CardBody>
                </Card>

                <div className="registro-templates">
                  <h3>Tipo de Registro</h3>
                  <div className="templates-grid">
                    {registroTemplates.map(template => (
                      <button
                        key={template.id}
                        className={`template-btn ${registroTipo === template.id ? 'active' : ''}`}
                        onClick={() => handleStartRegistro(template.id)}
                      >
                        {template.label}
                      </button>
                    ))}
                  </div>
                </div>

                {registroTipo && (
                  <Card className="registro-form-card">
                    <CardBody>
                      <h3>Registro: {registroTemplates.find(t => t.id === registroTipo)?.label}</h3>
                      
                      <div className="form-group">
                        <label>Fecha y Hora</label>
                        <div className="form-value">
                          {new Date().toLocaleDateString('es-CL')} {new Date().toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>

                      <div className="form-group">
                        <label>Profesional</label>
                        <div className="form-value">{profesionalActual.nombre}</div>
                      </div>

                      <div className="form-group">
                        <label>Observaciones</label>
                        <textarea 
                          className="form-textarea" 
                          placeholder="Ingrese observaciones clínicas..."
                          rows={4}
                        />
                      </div>

                      <div className="form-actions">
                        <Button variant="outline" onClick={() => navigate('/telecontrol')}>
                          Cancelar
                        </Button>
                        <Button variant="primary">
                          Guardar Registro
                        </Button>
                      </div>
                    </CardBody>
                  </Card>
                )}
              </>
            ) : (
              <Card className="no-patient-card">
                <CardBody>
                  <div className="empty-state">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                      <circle cx="9" cy="7" r="4"/>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                    </svg>
                    <h3>Seleccione un paciente</h3>
                    <p>Primero debe seleccionar un paciente de la lista para crear un registro.</p>
                    <Button variant="primary" onClick={() => setActiveTab('pacientes')}>
                      Ver Pacientes
                    </Button>
                  </div>
                </CardBody>
              </Card>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
}