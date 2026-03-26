import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { Card, CardBody } from '../components/Card';
import { NetworkIndicator } from '../components/NetworkIndicator';
import { useNetworkQuality } from '../hooks/useNetworkQuality';
import { useTimer } from '../hooks/useTimer';
import { getPacienteById, profesionalActual } from '../data/mockData';
import { formatDateTime } from '../utils/helpers';
import './Session.css';

type SessionView = 'waiting' | 'active' | 'notes' | 'post-session';

export function Session() {
  const { pacienteId } = useParams<{ pacienteId: string }>();
  const navigate = useNavigate();
  const paciente = pacienteId ? getPacienteById(pacienteId) : undefined;
  
  const [view, setView] = useState<SessionView>('waiting');
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{ sender: string; text: string; time: string }>>([]);
  const [chatInput, setChatInput] = useState('');
  const [notes, setNotes] = useState('');
  const [sessionStartTime] = useState(new Date());
  
  const { networkState } = useNetworkQuality('buena');
  const { formatted: timerFormatted } = useTimer(sessionStartTime);
  
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (view === 'waiting') {
      const timer = setTimeout(() => setView('active'), 3000);
      return () => clearTimeout(timer);
    }
  }, [view]);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [chatMessages]);

  if (!paciente) {
    return (
      <Layout title="Sesión" showHeader={true} showNav={false}>
        <div className="session-error">
          <p>Paciente no encontrado</p>
          <Button onClick={() => navigate('/telecontrol')}>Volver</Button>
        </div>
      </Layout>
    );
  }

  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    setChatMessages(prev => [...prev, {
      sender: profesionalActual.nombre.split(' ').slice(0, 2).join(' '),
      text: chatInput,
      time: new Date().toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' })
    }]);
    setChatInput('');
    
    setTimeout(() => {
      setChatMessages(prev => [...prev, {
        sender: paciente.nombre.split(' ').slice(0, 2).join(' '),
        text: 'Entendido, doctor.',
        time: new Date().toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 2000);
  };

  const handleEndSession = () => {
    setView('post-session');
  };

  const renderWaitingView = () => (
    <div className="session-waiting-view">
      <div className="waiting-animation">
        <div className="waiting-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 10l4.553-2.276A1 1 0 0 1 21 8.618v6.764a1 1 0 0 1-1.447.894L15 14M5 18h8a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2z"/>
          </svg>
        </div>
        <div className="waiting-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
      <h2>Conectando con {paciente.nombre}...</h2>
      <p>Esperando confirmación del paciente</p>
      <div className="waiting-patient-info">
        <div className="patient-avatar-large">
          {paciente.nombre.split(' ').map(n => n[0]).slice(0, 2).join('')}
        </div>
        <div className="patient-details-waiting">
          <span className="patient-name-waiting">{paciente.nombre}</span>
          <span className="patient-rut-waiting">{paciente.rut}</span>
        </div>
      </div>
      <Button variant="outline" onClick={() => navigate('/telecontrol')}>
        Cancelar
      </Button>
    </div>
  );

  const renderActiveView = () => (
    <div className="session-active-view">
      <div className="video-container">
        <div className="video-main">
          <div className={`video-placeholder ${!isVideoOn ? 'video-off' : ''}`}>
            {isVideoOn ? (
              <>
                <div className="video-simulated">
                  <div className="video-person">
                    <div className="video-avatar-large">
                      {paciente.nombre.split(' ').map(n => n[0]).slice(0, 2).join('')}
                    </div>
                    <span className="video-name">{paciente.nombre}</span>
                  </div>
                </div>
              </>
            ) : (
              <div className="video-off-content">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 1l22 22M21 21H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3m3-3h6l2 3h4a2 2 0 0 1 2 2v9.34"/>
                  <path d="M9.5 9.5A2 2 0 0 1 11 9a2 2 0 0 1 2 2"/>
                </svg>
                <span>Video desactivado</span>
              </div>
            )}
          </div>
          
          <div className="video-self">
            <div className={`video-placeholder-small ${!isVideoOn ? 'video-off' : ''}`}>
              <div className="video-avatar-small">
                {profesionalActual.nombre.split(' ').map(n => n[0]).slice(0, 2).join('')}
              </div>
            </div>
          </div>

          <div className="video-overlay-top">
            <div className="video-info">
              <span className="video-timer">{timerFormatted}</span>
              <NetworkIndicator 
                quality={networkState.quality} 
                latency={networkState.latency}
                showDetails
              />
            </div>
          </div>

          <div className="video-quality-badges">
            {networkState.quality === 'excelente' && (
              <Badge variant="success">HD</Badge>
            )}
            {networkState.quality === 'buena' && (
              <Badge variant="success">SD</Badge>
            )}
            {networkState.quality === 'regular' && (
              <Badge variant="warning">Baja</Badge>
            )}
            {(networkState.quality === 'mala' || networkState.quality === 'sin_conexion') && (
              <Badge variant="danger">Muy Baja</Badge>
            )}
          </div>
        </div>

        <div className="video-controls">
          <button 
            className={`control-btn ${!isAudioOn ? 'control-off' : ''}`}
            onClick={() => setIsAudioOn(!isAudioOn)}
          >
            {isAudioOn ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
                <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                <line x1="12" y1="19" x2="12" y2="23"/>
                <line x1="8" y1="23" x2="16" y2="23"/>
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="1" y1="1" x2="23" y2="23"/>
                <path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"/>
                <path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23"/>
                <line x1="12" y1="19" x2="12" y2="23"/>
                <line x1="8" y1="23" x2="16" y2="23"/>
              </svg>
            )}
          </button>
          
          <button 
            className={`control-btn ${!isVideoOn ? 'control-off' : ''}`}
            onClick={() => setIsVideoOn(!isVideoOn)}
          >
            {isVideoOn ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 10l4.553-2.276A1 1 0 0 1 21 8.618v6.764a1 1 0 0 1-1.447.894L15 14M5 18h8a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2z"/>
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M1 1l22 22M21 21H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3m3-3h6l2 3h4a2 2 0 0 1 2 2v9.34"/>
                <path d="M9.5 9.5A2 2 0 0 1 11 9a2 2 0 0 1 2 2"/>
              </svg>
            )}
          </button>
          
          <button 
            className={`control-btn ${isChatOpen ? 'control-active' : ''}`}
            onClick={() => setIsChatOpen(!isChatOpen)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
          </button>
          
          <button className="control-btn control-notes" onClick={() => setView('notes')}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
            </svg>
          </button>
          
          <button className="control-btn control-end" onClick={handleEndSession}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72"/>
              <polygon points="7 7 7 4 17 4 17 7"/>
            </svg>
          </button>
        </div>

        {isChatOpen && (
          <div className="chat-panel">
            <div className="chat-header">
              <span>Chat</span>
              <button onClick={() => setIsChatOpen(false)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
            <div className="chat-messages" ref={chatRef}>
              <div className="chat-message chat-other">
                <span className="chat-sender">Sistema</span>
                <span className="chat-text">Sesión de teleatención iniciada. Todo listo.</span>
              </div>
              {chatMessages.map((msg, idx) => (
                <div key={idx} className="chat-message chat-self">
                  <span className="chat-sender">{msg.sender}</span>
                  <span className="chat-text">{msg.text}</span>
                  <span className="chat-time">{msg.time}</span>
                </div>
              ))}
            </div>
            <div className="chat-input">
              <input
                type="text"
                placeholder="Escribe un mensaje..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendChat()}
              />
              <button onClick={handleSendChat}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="22" y1="2" x2="11" y2="13"/>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderNotesView = () => (
    <div className="session-notes-view">
      <div className="notes-header">
        <button className="back-btn" onClick={() => setView('active')}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <h2>Notas de la Sesión</h2>
      </div>
      
      <Card className="notes-card">
        <CardBody>
          <div className="note-field">
            <label>Notas clínicas</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ingrese observaciones clínicas..."
              rows={6}
            />
          </div>
          <div className="note-info">
            <span>Sesión: {paciente.nombre}</span>
            <span>Inicio: {formatDateTime(sessionStartTime.toLocaleString('es-CL'))}</span>
          </div>
        </CardBody>
      </Card>
      
      <div className="notes-actions">
        <Button variant="outline" onClick={() => setView('active')}>
          Continuar Sesión
        </Button>
        <Button variant="primary" onClick={handleEndSession}>
          Finalizar Sesión
        </Button>
      </div>
    </div>
  );

  const renderPostSessionView = () => (
    <div className="post-session-view">
      <div className="post-session-header">
        <div className="success-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
        </div>
        <h2>Sesión Finalizada</h2>
        <p>Duración: {timerFormatted}</p>
      </div>

      <Card className="record-card">
        <CardBody>
          <h3>Registro Clínico</h3>
          <div className="record-form">
            <div className="form-field">
              <label>Motivo de consulta</label>
              <input type="text" placeholder="Ingrese motivo..." />
            </div>
            <div className="form-field">
              <label>Subjetivo (Anamnesis)</label>
              <textarea rows={3} placeholder="Relato del paciente..." />
            </div>
            <div className="form-field">
              <label>Objetivo (Examen físico)</label>
              <textarea rows={3} placeholder="Hallazgos objetivos..." />
            </div>
            <div className="form-field">
              <label>Plan / Conducta</label>
              <textarea rows={3} placeholder="Plan de manejo..." />
            </div>
            <div className="form-field">
              <label>Recomendaciones</label>
              <textarea rows={2} placeholder="Recomendaciones al paciente..." />
            </div>
          </div>
        </CardBody>
      </Card>

      <div className="post-session-actions">
        <Button 
          variant="outline" 
          fullWidth
          onClick={() => navigate('/registro')}
        >
          Guardar y Continuar Después
        </Button>
        <Button 
          variant="primary" 
          fullWidth
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="6 9 6 2 18 2 18 9"/>
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>
              <rect x="6" y="14" width="12" height="8"/>
            </svg>
          }
          onClick={() => window.print()}
        >
          Imprimir Resumen
        </Button>
        <Button 
          variant="secondary" 
          fullWidth
          onClick={() => navigate('/telecontrol')}
        >
          Volver al Panel
        </Button>
      </div>
    </div>
  );

  return (
    <Layout title={`Sesión con ${paciente.nombre.split(' ')[0]}`} showNav={false} showHeader={true}>
      {view === 'waiting' && renderWaitingView()}
      {view === 'active' && renderActiveView()}
      {view === 'notes' && renderNotesView()}
      {view === 'post-session' && renderPostSessionView()}
    </Layout>
  );
}