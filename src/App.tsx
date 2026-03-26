import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Dashboard } from './pages/Dashboard';
import { Census } from './pages/Census';
import { CensusBoard } from './pages/CensusBoard';
import { Telecontrol } from './pages/Telecontrol';
import { Session } from './pages/Session';
import { PatientDetail } from './pages/PatientDetail';
import { PatientFlow } from './pages/PatientFlow';
import { Interconsulta } from './pages/Interconsulta';
import { Registro } from './pages/Registro';
import { Regulacion } from './pages/Regulacion';
import { PrintRecord } from './pages/PrintRecord';
import { Routes as RoutesPage } from './pages/Routes';
import { Ingreso } from './pages/Ingreso';
import { Alta } from './pages/Alta';
import { Briefing } from './pages/Briefing';
import { Escalamiento } from './pages/Escalamiento';
import { Recursos } from './pages/Recursos';
import { Equipo } from './pages/Equipo';
import { Indicadores } from './pages/Indicadores';
import { Protocolos } from './pages/Protocolos';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/censo" element={<Census />} />
        <Route path="/censo/board" element={<CensusBoard />} />
        <Route path="/rutas" element={<RoutesPage />} />
        <Route path="/telecontrol" element={<Telecontrol />} />
        <Route path="/telecontrol/sesion/:pacienteId" element={<Session />} />
        <Route path="/paciente/:id" element={<PatientDetail />} />
        <Route path="/paciente/:pacienteId/sala" element={<PatientFlow />} />
        <Route path="/interconsulta" element={<Interconsulta />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/regulacion" element={<Regulacion />} />
        <Route path="/print/:pacienteId" element={<PrintRecord />} />
        <Route path="/ingreso" element={<Ingreso />} />
        <Route path="/alta" element={<Alta />} />
        <Route path="/briefing" element={<Briefing />} />
        <Route path="/escalamiento" element={<Escalamiento />} />
        <Route path="/recursos" element={<Recursos />} />
        <Route path="/equipo" element={<Equipo />} />
        <Route path="/indicadores" element={<Indicadores />} />
        <Route path="/protocolos" element={<Protocolos />} />
      </Routes>
    </BrowserRouter>
  );
}