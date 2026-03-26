# HODOM Tele - Sistema de Teleatención

Hospital de San Carlos, Región de Ñuble, Chile.

**PROTOTIPO DEMOSTRATIVO** - No es un sistema clínico de producción.

## Descripción

HODOM Tele es un prototipo de módulo de teleatención médica diseñado para integrarse en el ecosistema HODOM OS (Capa Operativa Digital Hospitalaria). Este demo simula una experiencia completa de teleconsulta médica con enfoque mobile-first.

## Funcionalidades Simuladas

### Flujo Profesional
- **Panel General**: Vista general con estadísticas, alertas y accesos rápidos
- **Censo de Pacientes**: Lista de pacientes activos con estado de consentimiento
- **Telecontrol**: Centro de control de teleatención con sesiones activas y en espera
- **Sesión de Teleatención**: Videollamada simulada con:
  - Indicador de calidad de red (simulada)
  - Timer de sesión
  - Chat en tiempo real
  - Notas clínicas
  - Degradación visual según calidad de conexión
- **Post-Sesión**: Formulario de registro clínico (subjetivo, objetivo, plan)
- **Vista de Impresión**: Resumen printable del encuentro

### Flujo Paciente/Cuidador
- **Pantalla de Permisos**: Solicitud de cámara y micrófono
- **Sala de Espera**: Animación de conexión
- **Sesión Activa**: Vista simplificada del paciente
- **Post-Sesión**: Pantalla de confirmación

### Interconsulta Profesional
- Solicitud rápida entre profesionales

### Consentimiento y Auditabilidad
- Estados de consentimiento: Otorgado, Pendiente, Rechazado, Revocado
- Trazas de consentimiento en UI
- Metodos: Digital, Presencial, Telefónico
- Versionado de documentos de consentimiento

## Rutas Disponibles

| Ruta | Descripción |
|------|-------------|
| `/` | Panel General (Dashboard) |
| `/censo` | Censo de Pacientes |
| `/telecontrol` | Centro de Telecontrol |
| `/telecontrol/sesion/:pacienteId` | Sesión de Teleatención |
| `/paciente/:id` | Detalle de Paciente |
| `/paciente/:pacienteId/sala` | Flow del Paciente (demo link) |
| `/interconsulta` | Nueva Interconsulta |
| `/registro` | Registro Móvil (placeholder) |
| `/regulacion` | Regulación Clínica (placeholder) |
| `/print/:pacienteId` | Vista de Impresión |

## Tecnologías

- **Vite** - Build tool y servidor de desarrollo
- **React 18** - Librería de componentes
- **TypeScript** - Tipado estático
- **React Router 6** - Navegación
- **CSS Variables** - Theming mobile-first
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
- 5 pacientes con episodios HODOM
- 2 profesionales
- Sesiones de teleatención en diferentes estados
- Alertas del sistema
- Consentimientos en diferentes estados

Los datos son estáticos y no persisten entre recargas.

## Contexto HODOM OS

Este módulo forma parte de un ecosistema más amplio que incluye:
- Panel General
- Registro Móvil
- Regulación Clínica
- Georreferenciación
- Alta/Contrarreferencia
- Telecontrol (este módulo)

El diseño sigue los principios de:
- Reducción de carga cognitiva
- Mobile-first
- Operaciones simples y breves
- Imprimible cuando necesario
- Contextohospitalario chileno real (RUT, episodios HODOM, etc.)

## Limitaciones del Demo

- No hay backend real - todas las interacciones son simuladas
- Calidad de red es simulada con valores aleatorios
- No hay persistencia de datos
- No hay autenticación real
- No cumple con requisitos regulatorios reales

## Licencia

Para uso demostrativo únicamente.
