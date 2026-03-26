# HODOM OS - Sistema de Hospitalización Domiciliaria

Hospital de San Carlos, Región de Ñuble, Chile.

**PROTOTIPO DEMOSTRATIVO** - No es un sistema clínico de producción.

## Descripción

HODOM OS es un prototipo expandido de sistema de comando operativo para hospitalización domiciliaria. Este demo simula una experiencia completa de gestión de pacientes con enfoque mobile-first pero fortale desktop para demostración.

El sistema incluye funcionalidades de teleatención, gestión de rutas, censos operativos, regulación clínica, y administración de recursos hospitalarios.

## Módulos HODOM OS

### Módulos Operacionales (Núcleo)

| Módulo | Ruta | Descripción |
|--------|------|-------------|
| **Panel General** | `/` | Command Center con estadísticas, alertas y accesos rápidos |
| **Censo / Kanban** | `/censo` y `/censo/board` | Vista de pacientes activos, tablero Kanban con drag & drop |
| **Telecontrol** | `/telecontrol` | Centro de teleatención con sesiones activas/en espera |
| **Sesión Telecontrol** | `/telecontrol/sesion/:pacienteId` | Videollamada simulada con chat, notas, indicador de red |
| **Rutas y Georreferenciación** | `/rutas` | Planificación de rutas por macrozonas (urbana/periurbana/rural) |

### Módulos Clínicos

| Módulo | Ruta | Descripción |
|--------|------|-------------|
| **Ingreso / Elegibilidad** | `/ingreso` | Evaluación de criterios de ingreso, score de elegibilidad |
| **Alta / Contrarreferencia** | `/alta` | Solicitudes de alta médica, contrarreferencia APS |
| **Regulación Clínica** | `/regulacion` | Derivaciones, interconsultas, enlace APS |
| **Registro Móvil** | `/registro` | Registro clínico en terreno (signos vitales, notas, medicación) |
| **Protocolos / Cartera Clínica** | `/protocolos` | Biblioteca de protocolos clínicos y criterios |

### Módulos de Soporte Operacional

| Módulo | Ruta | Descripción |
|--------|------|-------------|
| **Briefing Matinal** | `/briefing` | Resumen diario de operaciones, alertas, cambios |
| **Escalamiento / Alertas** | `/escalamiento` | Sistema de escalamiento por niveles, gestión de casos |
| **Equipo / Roles / Turnos** | `/equipo` | Personal en servicio, turnos, disponibilidad |
| **Recursos / Equipamiento** | `/recursos` | Inventario de equipos, insumos, vehículos, oxígeno |
| **Indicadores / KPIs** | `/indicadores` | Panel de indicadores de actividad, calidad y tiempo |

### Vistas de Paciente

| Ruta | Descripción |
|------|-------------|
| `/paciente/:id` | Detalle de paciente con episodios y consentimiento |
| `/paciente/:pacienteId/sala` | Flow del paciente/cuidador (demostración) |
| `/print/:pacienteId` | Resumen printable del encuentro |
| `/interconsulta` | Solicitud de interconsulta entre profesionales |

## Tecnologías

- **Vite** - Build tool y servidor de desarrollo
- **React 18** - Librería de componentes
- **TypeScript 5** - Tipado estático
- **React Router 6** - Navegación
- **CSS Variables** - Theming mobile-first con soporte dark mode
- **PWA Ready** - Manifest para instalación

## Ejecutar

```bash
# Instalar dependencias
npm install

# Desarrollo
npm run dev

# Build producción
npm run build

# Preview build
npm run preview
```

## Datos Mockeados

Todo el sistema usa datos locales simulados:

- **8 pacientes** con episodios HODOM, localizaciones geográficas y estados de board
- **3 profesionales** con roles: médico, enfermera, regulador
- **3 unidades móviles** (urbana, periurbana, rural) con métricas operacionales
- **Solicitudes de ingreso** con criterios clínicos y administrativos
- **Solicitudes de alta** con resúmenes clínicos y controles pendientes
- **Items de briefing** matinal agrupados por prioridad
- **Escalamientos** con niveles 1-4 y estados de resolución
- **Recursos** incluyendo equipos médicos, insumos, medicamentos, vehículos
- **Indicadores** de actividad, calidad, tiempo y satisfacción
- **Protocolos** clínicos de ingreso, telecontrol, alta y emergencia

Los datos son estáticos y no persisten entre recargas.

## Características Operacionales

### Census Board (Kanban)
- Vista de tablero Kanban con columnas: Ingreso Pendiente, Hospitalizados Estables, En Alerta, Telecontrol Hoy, Alta Probable
- Tarjetas de paciente ricas con nombre, RUT, episodio, diagnóstico, riesgo, modalidad de seguimiento
- Drag & drop entre columnas para cambiar estado de pacientes
- Indicadores visuales de riesgo (bajo, medio, alto, crítico)

### Módulo de Rutas
- Planificación de 3 macrozonas: Urbana, Periurbana, Rural
- Drag & drop de pacientes a vehículos
- Métricas operacionales por ruta: visitas estimadas, km, duración, carga de urgencia
- Vista de mapa SVG con georreferenciación simulada
- Radio de cobertura: 20km / 45 min desde hospital base

### Telecontrol
- Sesiones de videollamada simuladas
- Indicador de calidad de red (con degrado visual)
- Timer de sesión
- Chat en tiempo real
- Notas clínicas durante la sesión
- Registro clínico post-sesión

### Command Center Dashboard
- Vista unificada de estado operativo
- Census por etapas con contadores
- Estado de rutas y asignación de pacientes
- Pacientes en alerta críticos
- Quick actions para acceso rápido

### Briefing Matinal
- Resumen del día con estadísticas clave
- Alertaspriorizadas por urgencia
- Cambios de turno y personal
- Recordatorios y información operativa

## Contexto HODOM OS

HODOM (Hospital Digital Domiciliario) es una extensión del hospital hacia el domicilio del paciente. El sistema está diseñado para:

- **20 cupos** disponibles para hospitalización domiciliaria
- Cobertura de **20km / 45 minutos** desde el hospital base
- **3 macrozonas**: Urbana, Periurbana y Rural
- Equipos de **cuarto turno** (turno noche) para cobertura extendida
- Integración con **SAMU**, **KTM** (equipo de respuesta rápida), y **Fono** (call center)

El diseño sigue los principios de:
- Reducción de carga cognitiva
- Mobile-first con demo desktop strong
- Operaciones simples y breves
- Imprimible cuando necesario
- Contexto hospitalario chileno real (RUT, episodios HODOM, etc.)

## Limitaciones del Demo

- No hay backend real - todas las interacciones son simuladas
- Calidad de red es simulada con valores aleatorios
- No hay persistencia de datos
- No hay autenticación real
- No cumple con requisitos regulatorios reales
- Mapa SVG es demostrativo, no usa API de mapas externa
- Pacientes y datos son ficticios

## Licencia

Para uso demostrativo únicamente.
