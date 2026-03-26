import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Card, CardBody } from '../components/Card';
import { Button } from '../components/Button';
import { profesionales } from '../data/mockData';
import './Interconsulta.css';

export function Interconsulta() {
  const navigate = useNavigate();
  const [selectedProfesional, setSelectedProfesional] = useState<string | null>(null);
  const [motivo, setMotivo] = useState('');
  const [enviado, setEnviado] = useState(false);

  const handleEnviar = () => {
    if (selectedProfesional && motivo) {
      setEnviado(true);
      setTimeout(() => navigate('/telecontrol'), 2000);
    }
  };

  if (enviado) {
    return (
      <Layout title="Interconsulta" showNav={true}>
        <div className="interconsulta-success">
          <div className="success-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
          </div>
          <h2>Solicitud Enviada</h2>
          <p>La interconsulta ha sido enviada al profesional seleccionado.</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Interconsulta Rápida" showNav={true}>
      <div className="interconsulta">
        <Card className="info-card">
          <CardBody>
            <div className="info-content">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="16" x2="12" y2="12"/>
                <line x1="12" y1="8" x2="12.01" y2="8"/>
              </svg>
              <p>Solicite una interconsulta rápida con otro profesional del equipo de salud.</p>
            </div>
          </CardBody>
        </Card>

        <Card className="profesionales-card">
          <CardBody>
            <h3>Seleccione Profesional</h3>
            <div className="profesionales-list">
              {profesionales.filter(p => p.id !== 'prof-001').map(prof => (
                <button
                  key={prof.id}
                  className={`profesional-item ${selectedProfesional === prof.id ? 'selected' : ''}`}
                  onClick={() => setSelectedProfesional(prof.id)}
                >
                  <div className="prof-avatar">
                    {prof.nombre.split(' ').map(n => n[0]).slice(0, 2).join('')}
                  </div>
                  <div className="prof-info">
                    <span className="prof-name">{prof.nombre}</span>
                    <span className="prof-role">{prof.especialidad || prof.rol}</span>
                  </div>
                  {selectedProfesional === prof.id && (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                      <polyline points="22 4 12 14.01 9 11.01"/>
                    </svg>
                  )}
                </button>
              ))}
            </div>
          </CardBody>
        </Card>

        <Card className="motivo-card">
          <CardBody>
            <h3>Motivo de Interconsulta</h3>
            <textarea
              value={motivo}
              onChange={(e) => setMotivo(e.target.value)}
              placeholder="Describa brevemente el motivo de la interconsulta..."
              rows={4}
            />
          </CardBody>
        </Card>

        <div className="interconsulta-actions">
          <Button 
            variant="outline" 
            fullWidth
            onClick={() => navigate('/telecontrol')}
          >
            Cancelar
          </Button>
          <Button 
            variant="primary" 
            fullWidth
            disabled={!selectedProfesional || !motivo}
            onClick={handleEnviar}
          >
            Enviar Solicitud
          </Button>
        </div>
      </div>
    </Layout>
  );
}