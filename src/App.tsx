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
      </Routes>
    </BrowserRouter>
  );
}