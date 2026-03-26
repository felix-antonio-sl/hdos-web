import './maintenance.css';

export default function App() {
  return (
    <main className="maintenance-page">
      <section className="maintenance-card">
        <span className="maintenance-eyebrow">HODOM OS</span>
        <h1 className="maintenance-title">Volvemos pronto</h1>
        <p className="maintenance-body">
          La plataforma se encuentra en preparación para su siguiente iteración.
          <br />
          Acceso público temporalmente restringido.
        </p>
        <div className="maintenance-divider" />
        <div className="maintenance-meta">
          <span>Hospitalización Domiciliaria</span>
          <span>Hospital de San Carlos</span>
        </div>
      </section>
    </main>
  );
}
