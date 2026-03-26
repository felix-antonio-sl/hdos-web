import { Layout } from '../components/Layout';
import { Card, CardBody } from '../components/Card';
import './Registro.css';

export function Registro() {
  return (
    <Layout title="Registro Móvil">
      <div className="registro">
        <Card className="placeholder-card">
          <CardBody>
            <div className="placeholder-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
              </svg>
            </div>
            <h2>Registro Clínico Móvil</h2>
            <p>Modulo de registro clínico móvil en desarrollo.</p>
            <p className="hint">Integración con sistema HODOM OS en proceso.</p>
          </CardBody>
        </Card>
      </div>
    </Layout>
  );
}