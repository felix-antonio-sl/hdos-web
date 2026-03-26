import { useParams, useNavigate } from 'react-router-dom';
import { getPacienteById, profesionalActual } from '../data/mockData';
import { calcularEdad, formatDateTime } from '../utils/helpers';
import './PrintRecord.css';

export function PrintRecord() {
  const { pacienteId } = useParams<{ pacienteId: string }>();
  const navigate = useNavigate();
  const paciente = pacienteId ? getPacienteById(pacienteId) : undefined;

  if (!paciente) {
    return (
      <div className="print-error">
        <p>Paciente no encontrado</p>
        <button onClick={() => navigate('/telecontrol')}>Volver</button>
      </div>
    );
  }

  const episodioActivo = paciente.episodios.find(e => e.estado === 'activo');

  return (
    <div className="print-record">
      <div className="print-header">
        <div className="print-logo">
          <svg width="40" height="40" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="6" fill="#1a56a8"/>
            <path d="M16 6c-5.5 0-10 4.5-10 10s4.5 10 10 10 10-4.5 10-10S21.5 6 16 6z" fill="#fff"/>
            <circle cx="16" cy="16" r="3" fill="#fff"/>
          </svg>
        </div>
        <div className="print-title">
          <h1>HODOM Tele</h1>
          <h2>Hospital de San Carlos - Teleatención</h2>
          <p>Región de Ñuble, Chile</p>
        </div>
        <div className="print-date">
          <p>Fecha: {new Date().toLocaleDateString('es-CL')}</p>
          <p>Hora: {new Date().toLocaleTimeString('es-CL')}</p>
        </div>
      </div>

      <div className="print-section">
        <h3>Datos del Paciente</h3>
        <table className="print-table">
          <tbody>
            <tr>
              <td className="label">Nombre</td>
              <td>{paciente.nombre}</td>
            </tr>
            <tr>
              <td className="label">RUT</td>
              <td>{paciente.rut}</td>
            </tr>
            <tr>
              <td className="label">Fecha de Nacimiento</td>
              <td>{paciente.fechaNacimiento} ({calcularEdad(paciente.fechaNacimiento)} años)</td>
            </tr>
            <tr>
              <td className="label">Episodio HODOM</td>
              <td>{episodioActivo?.codigo}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="print-section">
        <h3>Datos del Profesional</h3>
        <table className="print-table">
          <tbody>
            <tr>
              <td className="label">Nombre</td>
              <td>{profesionalActual.nombre}</td>
            </tr>
            <tr>
              <td className="label">RUT</td>
              <td>{profesionalActual.rut}</td>
            </tr>
            <tr>
              <td className="label">Especialidad</td>
              <td>{profesionalActual.especialidad}</td>
            </tr>
            <tr>
              <td className="label">Servicio</td>
              <td>{profesionalActual.servicio}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="print-section">
        <h3>Registro de Teleatención</h3>
        <table className="print-table">
          <tbody>
            <tr>
              <td className="label">Fecha y Hora de Inicio</td>
              <td>{formatDateTime(new Date().toLocaleString('es-CL'))}</td>
            </tr>
            <tr>
              <td className="label">Fecha y Hora de Término</td>
              <td>{formatDateTime(new Date().toLocaleString('es-CL'))}</td>
            </tr>
            <tr>
              <td className="label">Duración</td>
              <td>-- minutos</td>
            </tr>
            <tr>
              <td className="label">Modalidad</td>
              <td>Videoconsulta</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="print-section">
        <h3>Consentimiento Informado</h3>
        <div className="consent-status">
          <span className="consent-badge">✓ Otorgado</span>
          <p>Consentimiento informado para teleatención firmado digitalmente el {formatDateTime(paciente.consentimiento.fechaRespuesta || paciente.consentimiento.fechaSolicitud)}</p>
        </div>
      </div>

      <div className="print-section">
        <h3>Nota Clínica</h3>
        <div className="clinical-note">
          <div className="note-field">
            <label>Motivo de Consulta:</label>
            <div className="note-line"></div>
          </div>
          <div className="note-field">
            <label>Subjetivo:</label>
            <div className="note-content"></div>
          </div>
          <div className="note-field">
            <label>Objetivo:</label>
            <div className="note-content"></div>
          </div>
          <div className="note-field">
            <label>Plan / Conducta:</label>
            <div className="note-content"></div>
          </div>
          <div className="note-field">
            <label>Recomendaciones:</label>
            <div className="note-content"></div>
          </div>
        </div>
      </div>

      <div className="print-section">
        <h3>Impresión Diagnóstica</h3>
        <div className="impression-lines">
          <div className="impression-line"></div>
          <div className="impression-line"></div>
        </div>
      </div>

      <div className="print-footer">
        <div className="signature-box">
          <p>Firma Profesional</p>
          <div className="signature-line"></div>
        </div>
        <div className="signature-box">
          <p>Firma Paciente/Cuidador</p>
          <div className="signature-line"></div>
        </div>
      </div>

      <div className="print-actions no-print">
        <button onClick={() => window.print()}>Imprimir</button>
        <button onClick={() => navigate('/telecontrol')}>Volver</button>
      </div>
    </div>
  );
}