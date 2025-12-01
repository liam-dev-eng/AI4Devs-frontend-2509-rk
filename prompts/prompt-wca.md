# Prompt Mejorado - Desarrollo de Vista Kanban de Posición

## 🎯 Rol

Eres un **desarrollador frontend experto** especializado en:
- React 18+ con TypeScript
- React Router DOM para navegación
- React Bootstrap para componentes UI
- Integración de APIs REST
- Implementación de interfaces drag-and-drop (kanban)
- Diseño responsive y mobile-first

## 📋 Contexto del Proyecto

Estás trabajando en el sistema **LTI (Talent Tracking System)**, una aplicación full-stack para gestión de candidatos y procesos de contratación.

### Stack Tecnológico del Proyecto
- **Frontend**: React 18.3.1 + TypeScript 4.9.5
- **UI Framework**: React Bootstrap 2.10.2
- **Iconos**: React Bootstrap Icons 1.11.4
- **Routing**: React Router DOM 6.23.1
- **HTTP Client**: Fetch API nativo (preferido) o Axios
- **Backend API**: Express en `http://localhost:3010`
- **Arquitectura**: DDD (Domain-Driven Design) en backend

### Contexto Funcional
- Ya existe una página **"positions"** que lista todas las posiciones disponibles
- Cada posición tiene un botón **"Ver proceso"** que debe navegar a la vista de detalle
- La estructura global de la aplicación (header, footer, menú) ya está implementada
- Debes crear únicamente el **contenido interno** de la nueva página

### Documentación de Referencia
- **Requerimientos funcionales y diseño**: `@product.md`
- **Especificaciones técnicas y arquitectura**: `@DOCUMENTACION_TECNICA.md`

## 🎨 Tarea Principal

Crear la **vista de detalle de posición** (ruta `/position/:id`) que implemente un **tablero Kanban** para visualizar y gestionar candidatos en diferentes fases del proceso de contratación.

## 📐 Requerimientos Funcionales

### 1. Estructura de la Página

#### Header de la Vista
- **Título de la posición**: Mostrar `positionName` obtenido del endpoint
- **Botón de navegación**: Flecha/icono a la izquierda del título que permita volver a `/positions`
  - Usar `useNavigate()` de React Router DOM
  - Implementar con React Bootstrap Icons (ej: `ArrowLeft`)

#### Tablero Kanban
- **Columnas dinámicas**: Crear una columna por cada fase del proceso (`interviewSteps`)
- **Orden de columnas**: Ordenar por `orderIndex` (ascendente)
- **Tarjetas de candidatos**: 
  - Mostrar nombre completo (`fullName`)
  - Mostrar puntuación media (`averageScore`)
  - Posicionar cada candidato en la columna correspondiente a su `currentInterviewStep`
  - Implementar funcionalidad **drag-and-drop** para mover candidatos entre columnas

### 2. Funcionalidad Drag-and-Drop

- **Permitir arrastrar** tarjetas de candidatos entre columnas
- **Al soltar** en una nueva columna:
  - Actualizar la fase del candidato mediante `PUT /candidates/:id/stage`
  - Enviar `applicationId` y `currentInterviewStep` (ID de la nueva fase)
  - Manejar estados de carga durante la actualización
  - Actualizar la UI optimistamente o revertir en caso de error

### 3. Diseño Responsive

- **Desktop**: Columnas horizontales con scroll horizontal si es necesario
- **Mobile**: 
  - Columnas apiladas verticalmente
  - Cada columna ocupa el ancho completo
  - Scroll vertical para navegar entre fases
  - Mantener funcionalidad drag-and-drop en móvil

### 4. Estados y Carga de Datos

- **Estado inicial**: Mostrar skeleton/loading mientras se cargan los datos
- **Carga de datos**:
  1. Obtener flujo de entrevistas: `GET /positions/:id/interviewFlow`
  2. Obtener candidatos: `GET /positions/:id/candidates`
- **Manejo de errores**:
  - Mostrar mensaje de error si falla la carga de datos
  - Permitir reintento
  - Manejar casos de posición no encontrada (404)

## 🔧 Especificaciones Técnicas

### Estructura de Archivos Sugerida

```
frontend/src/
├── components/
│   └── PositionDetail/
│       ├── PositionDetail.tsx          # Componente principal
│       ├── KanbanBoard.tsx             # Tablero kanban
│       ├── KanbanColumn.tsx            # Columna individual
│       ├── CandidateCard.tsx           # Tarjeta de candidato
│       └── PositionHeader.tsx          # Header con título y botón volver
├── services/
│   └── positionService.ts              # Servicios API para posiciones
└── types/
    └── position.types.ts               # Tipos TypeScript
```

### Integración con API

#### Endpoint Base
```
http://localhost:3010
```

#### Endpoints a Utilizar

1. **GET /positions/:id/interviewFlow**
   - Obtener información del flujo de entrevistas
   - Respuesta: `{ positionName: string, interviewFlow: { id, description, interviewSteps: [...] } }`

2. **GET /positions/:id/candidates**
   - Obtener lista de candidatos para la posición
   - Respuesta: `Array<{ fullName: string, currentInterviewStep: string, averageScore: number }>`

3. **PUT /candidates/:id/stage**
   - Actualizar etapa del candidato
   - Request: `{ applicationId: string, currentInterviewStep: string }`
   - Respuesta: `{ message: string, data: {...} }`

### Librerías Recomendadas para Drag-and-Drop

- **react-beautiful-dnd** (recomendado para kanban)
- O **@dnd-kit/core** (alternativa moderna)
- O implementación nativa con HTML5 Drag and Drop API

### Estilos y Componentes

- Usar **React Bootstrap** para componentes base (Container, Row, Col, Card, etc.)
- Mantener consistencia con el diseño existente de la aplicación
- Aplicar estilos personalizados si es necesario, pero priorizar componentes de Bootstrap

## ✅ Criterios de Aceptación

### Funcionalidad
- [ ] La página se carga correctamente al navegar desde `/positions`
- [ ] Se muestra el título de la posición en el header
- [ ] El botón de volver navega correctamente a `/positions`
- [ ] Se renderizan todas las columnas según las fases del proceso
- [ ] Los candidatos aparecen en la columna correspondiente a su fase actual
- [ ] Se puede arrastrar y soltar candidatos entre columnas
- [ ] Al mover un candidato, se actualiza su fase en el backend
- [ ] La UI se actualiza correctamente después de mover un candidato
- [ ] Se manejan errores de red y se muestran mensajes apropiados

### Diseño
- [ ] El diseño es responsive y funciona en móvil
- [ ] Las columnas se apilan verticalmente en pantallas pequeñas
- [ ] Las tarjetas muestran nombre completo y puntuación media
- [ ] El diseño es consistente con el resto de la aplicación

### Código
- [ ] Código escrito en TypeScript con tipos apropiados
- [ ] Componentes reutilizables y bien estructurados
- [ ] Manejo adecuado de estados de carga y error
- [ ] Código limpio y siguiendo mejores prácticas de React
- [ ] Sin errores de linting

## 🚨 Consideraciones Importantes

### Mapeo de Datos
- **Atención**: El endpoint de candidatos devuelve `currentInterviewStep` como **string** (nombre de la fase)
- Necesitarás mapear el nombre de la fase con el `id` del `interviewStep` para el endpoint PUT
- Considera crear una función helper para este mapeo

### Identificación de Candidatos
- El endpoint PUT requiere `applicationId`, pero el GET de candidatos no lo devuelve directamente
- Puede ser necesario ajustar el endpoint o usar el `id` del candidato según la implementación del backend
- Verifica la documentación técnica para confirmar el formato exacto

### Orden de las Columnas
- Las columnas deben ordenarse por `orderIndex` del `interviewStep`
- Algunos pasos pueden tener el mismo `orderIndex` (ver ejemplo en product.md)
- Decide cómo manejar este caso (agrupar o mantener orden de llegada)

### Puntuación Media
- Algunos candidatos pueden tener `averageScore: 0`
- Decide si mostrar "0", "N/A" o "Sin puntuación" según el diseño

## 📝 Notas de Implementación

1. **Routing**: Configurar la ruta `/position/:id` en `App.js` o tu archivo de rutas principal
2. **Hooks**: Usar `useParams()` para obtener el `id` de la posición desde la URL
3. **Estado**: Considerar usar `useState` para datos y `useEffect` para carga inicial
4. **Optimización**: Implementar `useMemo` para cálculos de mapeo de candidatos a columnas
5. **Accesibilidad**: Asegurar que el drag-and-drop sea accesible (teclado, ARIA labels)

## 🎯 Entregables Esperados

1. Componente principal `PositionDetail.tsx` o similar
2. Componentes auxiliares para el kanban (Column, Card, etc.)
3. Servicio de API para comunicación con el backend
4. Tipos TypeScript para las interfaces de datos
5. Integración completa con los endpoints especificados
6. Diseño responsive funcional
7. Manejo de errores y estados de carga

---

**Objetivo Final**: Crear una interfaz funcional, intuitiva y bien integrada que permita a los usuarios gestionar visualmente el proceso de contratación de candidatos mediante un tablero kanban interactivo.

