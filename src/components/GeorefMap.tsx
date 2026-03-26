import { Paciente, RouteVehicle } from '../types';
import './GeorefMap.css';

interface GeorefMapProps {
  pacientes: Paciente[];
  vehicles: RouteVehicle[];
  selectedZone: 'urbana' | 'periurbana' | 'rural' | null;
}

const SAN_CARLOS_CENTER = { lat: -36.4280, lng: -71.9550 };

const LOCALIDADES: { name: string; lat: number; lng: number }[] = [
  { name: 'San Carlos', lat: -36.4248, lng: -71.9581 },
  { name: 'San Nicolás', lat: -36.4800, lng: -71.9000 },
  { name: 'Ñiquén', lat: -36.5200, lng: -71.8500 },
  { name: 'San Gregorio', lat: -36.4000, lng: -71.8200 },
  { name: 'Cachapoal', lat: -36.5500, lng: -71.7500 },
  { name: 'San Fabián', lat: -36.6200, lng: -71.5500 },
  { name: 'Coihueco', lat: -36.5200, lng: -72.0500 },
  { name: 'Bulnes', lat: -36.3200, lng: -72.1000 },
];

const ZONE_COLORS = {
  urbana: '#1a56a8',
  periurbana: '#059669',
  rural: '#d97706'
};

const ZONE_CIRCLES = {
  urbana: { rx: 80, ry: 60 },
  periurbana: { rx: 140, ry: 100 },
  rural: { rx: 220, ry: 160 }
};

export function GeorefMap({ pacientes, vehicles, selectedZone }: GeorefMapProps) {
  const svgWidth = 600;
  const svgHeight = 500;
  const centerX = 300;
  const centerY = 250;

  const scaleLat = (lat: number) => centerY + (SAN_CARLOS_CENTER.lat - lat) * 8000;
  const scaleLng = (lng: number) => centerX + (lng - SAN_CARLOS_CENTER.lng) * 8000;

  const getPatientPosition = (paciente: Paciente) => {
    if (paciente.domicilio?.coordenadas) {
      return {
        x: scaleLng(paciente.domicilio.coordenadas.lng),
        y: scaleLat(paciente.domicilio.coordenadas.lat)
      };
    }
    return { x: centerX + Math.random() * 100 - 50, y: centerY + Math.random() * 100 - 50 };
  };

  const getVehiclePatients = (macroZona: 'urbana' | 'periurbana' | 'rural') => {
    return pacientes.filter(p => p.routeAssignment?.macroZona === macroZona);
  };

  const filteredPatients = selectedZone 
    ? pacientes.filter(p => p.routeAssignment?.macroZona === selectedZone)
    : pacientes;

  return (
    <div className="georef-map">
      <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="map-svg">
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        <rect x="0" y="0" width={svgWidth} height={svgHeight} fill="#f8fafc"/>

        {!selectedZone && (
          <>
            <ellipse 
              cx={centerX} cy={centerY} 
              rx={ZONE_CIRCLES.rural.rx} ry={ZONE_CIRCLES.rural.ry}
              fill="rgba(217, 119, 6, 0.05)"
              stroke={ZONE_COLORS.rural}
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <ellipse 
              cx={centerX} cy={centerY} 
              rx={ZONE_CIRCLES.periurbana.rx} ry={ZONE_CIRCLES.periurbana.ry}
              fill="rgba(5, 150, 105, 0.05)"
              stroke={ZONE_COLORS.periurbana}
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <ellipse 
              cx={centerX} cy={centerY} 
              rx={ZONE_CIRCLES.urbana.rx} ry={ZONE_CIRCLES.urbana.ry}
              fill="rgba(26, 86, 168, 0.08)"
              stroke={ZONE_COLORS.urbana}
              strokeWidth="2"
            />
          </>
        )}

        {selectedZone && (
          <ellipse 
            cx={centerX} cy={centerY} 
            rx={ZONE_CIRCLES[selectedZone].rx * 1.1} ry={ZONE_CIRCLES[selectedZone].ry * 1.1}
            fill="rgba(26, 86, 168, 0.05)"
            stroke={ZONE_COLORS[selectedZone]}
            strokeWidth="2"
            filter="url(#glow)"
          />
        )}

        <g className="localidades">
          {LOCALIDADES.map((loc) => (
            <g key={loc.name}>
              <circle 
                cx={scaleLng(loc.lng)} 
                cy={scaleLat(loc.lat)} 
                r={3}
                fill="#64748b"
              />
              <text 
                x={scaleLng(loc.lng) + 8} 
                y={scaleLat(loc.lat) - 5}
                fontSize="9"
                fill="#64748b"
                fontFamily="var(--font-sans)"
              >
                {loc.name}
              </text>
            </g>
          ))}
        </g>

        <g className="hospital-marker">
          <circle cx={centerX} cy={centerY} r="8" fill="#dc2626" filter="url(#glow)"/>
          <circle cx={centerX} cy={centerY} r="4" fill="white"/>
          <text x={centerX + 12} y={centerY - 8} fontSize="10" fontWeight="600" fill="#dc2626">
            Hospital San Carlos
          </text>
        </g>

        {!selectedZone && vehicles.map(vehicle => {
          const vehiclePatients = getVehiclePatients(vehicle.macroZona);
          if (vehiclePatients.length === 0) return null;

          const points = vehiclePatients.map(p => {
            const pos = getPatientPosition(p);
            return `${pos.x},${pos.y}`;
          }).join(' ');

          return (
            <polyline
              key={vehicle.id}
              points={`${centerX},${centerY} ${points}`}
              fill="none"
              stroke={ZONE_COLORS[vehicle.macroZona]}
              strokeWidth="2"
              strokeDasharray={vehicle.macroZona === 'rural' ? "8 4" : "4 4"}
              opacity="0.6"
            />
          );
        })}

        <g className="patient-markers">
          {filteredPatients.map(paciente => {
            const pos = getPatientPosition(paciente);
            const color = ZONE_COLORS[paciente.routeAssignment?.macroZona || 'urbana'];
            const riesgo = paciente.riesgo || 'bajo';

            return (
              <g key={paciente.id} className="patient-marker-group">
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={riesgo === 'critico' || riesgo === 'alto' ? 10 : 7}
                  fill={color}
                  stroke="white"
                  strokeWidth="2"
                  filter={riesgo === 'critico' ? "url(#glow)" : undefined}
                  className={`marker marker-${riesgo}`}
                />
                <text
                  x={pos.x}
                  y={pos.y + 3}
                  fontSize="7"
                  fill="white"
                  textAnchor="middle"
                  fontWeight="600"
                >
                  {paciente.nombre.split(' ').map(n => n[0]).slice(0, 2).join('')}
                </text>
              </g>
            );
          })}
        </g>

        <g className="legend">
          <rect x={svgWidth - 140} y={20} width={120} height={95} rx="6" fill="white" stroke="#e2e8f0"/>
          <text x={svgWidth - 125} y={40} fontSize="10" fontWeight="600" fill="#0f172a">Macrozonas</text>
          
          <circle cx={svgWidth - 120} cy={55} r="5" fill={ZONE_COLORS.urbana}/>
          <text x={svgWidth - 108} y={58} fontSize="9" fill="#475569">Urbana</text>
          
          <circle cx={svgWidth - 120} cy={73} r="5" fill={ZONE_COLORS.periurbana}/>
          <text x={svgWidth - 108} y={76} fontSize="9" fill="#475569">Periurbana</text>
          
          <circle cx={svgWidth - 120} cy={91} r="5" fill={ZONE_COLORS.rural}/>
          <text x={svgWidth - 108} y={94} fontSize="9" fill="#475569">Rural</text>
        </g>

        <g className="scale-indicator">
          <line x1={30} y1={svgHeight - 30} x2={30 + 50} y2={svgHeight - 30} stroke="#94a3b8" strokeWidth="2"/>
          <text x={30} y={svgHeight - 15} fontSize="8" fill="#94a3b8">0</text>
          <text x={60} y={svgHeight - 15} fontSize="8" fill="#94a3b8">~5km</text>
        </g>
      </svg>

      <div className="map-stats">
        <div className="stat">
          <span className="stat-value">{filteredPatients.length}</span>
          <span className="stat-label">Pacientes en ruta</span>
        </div>
        <div className="stat">
          <span className="stat-value">{vehicles.reduce((acc, v) => acc + v.pacientes.length, 0)}</span>
          <span className="stat-label">Visitas programadas</span>
        </div>
        <div className="stat">
          <span className="stat-value">{filteredPatients.filter(p => p.urgencia === 'urgente').length}</span>
          <span className="stat-label">Casos urgentes</span>
        </div>
      </div>
    </div>
  );
}