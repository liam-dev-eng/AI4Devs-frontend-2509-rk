# Documentación Técnica - LTI Talent Tracking System

## 📋 Resumen del Proyecto

Sistema de seguimiento de talento (LTI) desarrollado como aplicación full-stack que permite gestionar candidatos, posiciones de trabajo y procesos de entrevistas. El proyecto implementa una arquitectura de dominio (DDD) en el backend y utiliza React en el frontend.

---

## 🛠️ Stack Tecnológico

### Frontend
- **Framework**: React 18.3.1 (Create React App)
- **Lenguaje**: TypeScript 4.9.5 + JavaScript
- **UI Framework**: React Bootstrap 2.10.2
- **Iconos**: React Bootstrap Icons 1.11.4
- **Routing**: React Router DOM 6.23.1
- **Fecha**: React Datepicker 6.9.0
- **HTTP Client**: Fetch API nativo + Axios (en algunos servicios)
- **Build Tool**: React Scripts 5.0.1

### Backend
- **Runtime**: Node.js
- **Framework**: Express 4.19.2
- **Lenguaje**: TypeScript 4.9.5
- **ORM**: Prisma 5.13.0
- **Base de Datos**: PostgreSQL
- **File Upload**: Multer 1.4.5-lts.1
- **CORS**: cors 2.8.5
- **Documentación API**: Swagger (swagger-jsdoc, swagger-ui-express)

### Infraestructura
- **Base de Datos**: PostgreSQL (Docker)
- **Containerización**: Docker Compose
- **Gestión de Entorno**: dotenv 16.4.5

---

## 🏗️ Arquitectura del Proyecto

### Arquitectura General
El proyecto sigue una **arquitectura de dominio (DDD - Domain-Driven Design)** en el backend, separando las responsabilidades en capas:

```
┌─────────────────────────────────────────┐
│           Frontend (React)              │
│         http://localhost:3000           │
└──────────────┬──────────────────────────┘
               │ HTTP/REST
               │ CORS habilitado
┌──────────────▼──────────────────────────┐
│        Backend (Express + TypeScript)   │
│         http://localhost:3010           │
│  ┌──────────────────────────────────┐  │
│  │  Presentation (Controllers)      │  │
│  ├──────────────────────────────────┤  │
│  │  Application (Services)          │  │
│  ├──────────────────────────────────┤  │
│  │  Domain (Models)                 │  │
│  ├──────────────────────────────────┤  │
│  │  Infrastructure (Prisma Client)  │  │
│  └──────────────────────────────────┘  │
└──────────────┬──────────────────────────┘
               │ Prisma ORM
┌──────────────▼──────────────────────────┐
│     PostgreSQL (Docker Container)       │
│         localhost:5432                   │
└─────────────────────────────────────────┘
```

### Estructura de Capas del Backend

1. **Presentation Layer** (`src/presentation/`)
   - Controladores que manejan las peticiones HTTP
   - Validación de entrada
   - Formateo de respuestas

2. **Application Layer** (`src/application/`)
   - Lógica de negocio y casos de uso
   - Servicios de aplicación
   - Validadores de datos

3. **Domain Layer** (`src/domain/`)
   - Modelos de dominio
   - Entidades de negocio
   - Lógica de dominio pura

4. **Infrastructure Layer** (`src/infrastructure/`)
   - Acceso a datos mediante Prisma
   - Servicios de infraestructura (ej: file upload)

---

## 📁 Estructura de Directorios

```
AI4Devs-frontend-2509-rk/
├── frontend/                    # Aplicación React
│   ├── src/
│   │   ├── components/          # Componentes React
│   │   │   ├── AddCandidateForm.js
│   │   │   ├── FileUploader.js
│   │   │   ├── Positions.tsx
│   │   │   └── RecruiterDashboard.js
│   │   ├── services/            # Servicios de API
│   │   │   └── candidateService.js
│   │   ├── App.js              # Componente principal con routing
│   │   └── index.tsx           # Punto de entrada
│   ├── public/                 # Archivos estáticos
│   └── build/                  # Build de producción
│
├── backend/                     # Aplicación Express
│   ├── src/
│   │   ├── index.ts            # Punto de entrada del servidor
│   │   ├── routes/             # Definición de rutas
│   │   │   ├── candidateRoutes.ts
│   │   │   └── positionRoutes.ts
│   │   ├── presentation/      # Capa de presentación
│   │   │   └── controllers/
│   │   │       ├── candidateController.ts
│   │   │       └── positionController.ts
│   │   ├── application/        # Capa de aplicación
│   │   │   └── services/
│   │   │       ├── candidateService.ts
│   │   │       ├── positionService.ts
│   │   │       └── fileUploadService.ts
│   │   ├── domain/             # Capa de dominio
│   │   │   └── models/
│   │   │       ├── Candidate.ts
│   │   │       ├── Position.ts
│   │   │       └── ...
│   │   └── tests/              # Tests unitarios
│   ├── prisma/
│   │   ├── schema.prisma       # Esquema de base de datos
│   │   ├── migrations/         # Migraciones de BD
│   │   └── seed.ts            # Datos de prueba
│   └── dist/                   # Código compilado (TypeScript → JavaScript)
│
├── docker-compose.yml          # Configuración Docker
├── package.json                # Dependencias raíz
└── README.md                   # Documentación principal
```

---

## 🔌 Conexión Frontend-Backend

### Configuración de CORS
El backend está configurado para aceptar peticiones desde el frontend:

```typescript
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
```

### Comunicación HTTP
El frontend se comunica con el backend mediante:

1. **Fetch API nativo** (principalmente):
   - Usado en `FileUploader.js` y `AddCandidateForm.js`
   - Endpoint base: `http://localhost:3010`

2. **Axios** (en algunos servicios):
   - Usado en `candidateService.js`
   - Configuración similar a Fetch

### Ejemplo de Llamada API

```javascript
// Frontend - candidateService.js
const response = await axios.post('http://localhost:3010/candidates', candidateData);

// O usando Fetch
const res = await fetch('http://localhost:3010/candidates', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(candidateData)
});
```

### Flujo de Datos

1. **Usuario interactúa** con componente React
2. **Componente llama** a servicio (`candidateService.js` o fetch directo)
3. **Servicio envía** petición HTTP al backend (`http://localhost:3010`)
4. **Backend procesa** en capas (Controller → Service → Domain → Infrastructure)
5. **Backend consulta** base de datos mediante Prisma
6. **Respuesta JSON** retorna al frontend
7. **Frontend actualiza** UI con los datos recibidos

---

## 🛣️ Endpoints de la API

### Base URL
```
http://localhost:3010
```

### Endpoints Disponibles

#### 1. **POST /candidates**
Crea un nuevo candidato en el sistema.

**Request Body:**
```json
{
  "firstName": "Albert",
  "lastName": "Saelices",
  "email": "albert.saelices@gmail.com",
  "phone": "656874937",
  "address": "Calle Sant Dalmir 2, 5ºB. Barcelona",
  "educations": [
    {
      "institution": "UC3M",
      "title": "Computer Science",
      "startDate": "2006-12-31",
      "endDate": "2010-12-26"
    }
  ],
  "workExperiences": [
    {
      "company": "Coca Cola",
      "position": "SWE",
      "description": "",
      "startDate": "2011-01-13",
      "endDate": "2013-01-17"
    }
  ],
  "cv": {
    "filePath": "uploads/1715760936750-cv.pdf",
    "fileType": "application/pdf"
  }
}
```

**Response:** `201 Created`
```json
{
  "id": 1,
  "firstName": "Albert",
  "lastName": "Saelices",
  ...
}
```

---

#### 2. **GET /candidates/:id**
Obtiene un candidato por su ID.

**Response:** `200 OK`
```json
{
  "id": 1,
  "firstName": "Albert",
  "lastName": "Saelices",
  "email": "albert.saelices@gmail.com",
  ...
}
```

**Errores:**
- `400`: ID inválido
- `404`: Candidato no encontrado
- `500`: Error interno del servidor

---

#### 3. **PUT /candidates/:id**
Actualiza la etapa de entrevista de un candidato.

**Request Body:**
```json
{
  "applicationId": 1,
  "currentInterviewStep": 2
}
```

**Response:** `200 OK`
```json
{
  "message": "Candidate stage updated successfully",
  "data": {
    "id": 1,
    "positionId": 1,
    "candidateId": 1,
    "currentInterviewStep": 2,
    ...
  }
}
```

---

#### 4. **POST /upload**
Sube un archivo (CV) al servidor.

**Request:** `multipart/form-data`
- Campo: `file` (PDF o DOCX)

**Response:** `200 OK`
```json
{
  "filePath": "uploads/1715760936750-cv.pdf",
  "fileType": "application/pdf"
}
```

**Errores:**
- `400`: Tipo de archivo inválido (solo PDF y DOCX)
- `500`: Error durante la subida

---

#### 5. **GET /position/:id/candidates**
Obtiene todos los candidatos para una posición específica.

**Response:** `200 OK`
```json
[
  {
    "fullName": "Albert Saelices",
    "currentInterviewStep": "Entrevista técnica",
    "averageScore": 8.5
  }
]
```

**Errores:**
- `404`: Posición no encontrada
- `500`: Error interno del servidor

---

#### 6. **GET /position/:id/interviewflow**
Obtiene el flujo de entrevistas de una posición.

**Response:** `200 OK`
```json
{
  "interviewFlow": {
    "id": 1,
    "steps": [...]
  }
}
```

---

### Validaciones de Entrada

El backend valida los datos según el esquema OpenAPI (`api-spec.yaml`):

- **firstName/lastName**: 2-50 caracteres, solo letras y espacios
- **email**: Formato de email válido
- **phone**: Formato de teléfono válido
- **address**: Máximo 100 caracteres
- **Fechas**: Formato `YYYY-MM-DD`

---

## 🗄️ Base de Datos

### Tecnología
- **SGBD**: PostgreSQL
- **ORM**: Prisma
- **Conexión**: Docker Container

### Modelos Principales

#### Candidate
- Información personal del candidato
- Relaciones: Education, WorkExperience, Resume, Application

#### Position
- Posiciones de trabajo disponibles
- Relaciones: Company, InterviewFlow, Application

#### Application
- Aplicaciones de candidatos a posiciones
- Relaciones: Candidate, Position, InterviewStep, Interview

#### Interview
- Entrevistas realizadas
- Relaciones: Application, InterviewStep, Employee

#### InterviewFlow
- Flujos de entrevistas configurados
- Relaciones: InterviewStep, Position

### Configuración de Conexión

**Docker Compose:**
```yaml
services:
  db:
    image: postgres
    environment:
      POSTGRES_PASSWORD: ${DB_PASSWORD}
      POSTGRES_USER: ${DB_USER}
      POSTGRES_DB: ${DB_NAME}
    ports:
      - ${DB_PORT}:5432
```

**Prisma Schema:**
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

### Migraciones

Para aplicar cambios en la base de datos:

```bash
cd backend
npx prisma migrate dev
npx prisma generate
```

---

## 🔄 Flujo de Trabajo Típico

### 1. Agregar un Candidato

```
Usuario → AddCandidateForm
  ↓
Sube CV → POST /upload → Backend guarda archivo
  ↓
Completa formulario → POST /candidates → Backend valida y guarda
  ↓
Prisma crea registros en BD (Candidate, Education, WorkExperience, Resume)
  ↓
Respuesta 201 → Frontend muestra éxito
```

### 2. Ver Candidatos por Posición

```
Usuario → Positions Component
  ↓
Selecciona posición → GET /position/:id/candidates
  ↓
Backend consulta BD mediante Prisma
  ↓
Retorna lista de candidatos con sus etapas
  ↓
Frontend renderiza tabla/dashboard
```

### 3. Actualizar Etapa de Entrevista

```
Usuario → RecruiterDashboard
  ↓
Cambia etapa → PUT /candidates/:id
  ↓
Backend actualiza Application.currentInterviewStep
  ↓
Respuesta 200 → Frontend actualiza UI
```

---

## 🚀 Scripts de Ejecución

### Backend
```bash
cd backend
npm install          # Instalar dependencias
npm run build        # Compilar TypeScript
npm start            # Ejecutar servidor (producción)
npm run dev          # Ejecutar en modo desarrollo
```

### Frontend
```bash
cd frontend
npm install          # Instalar dependencias
npm start            # Ejecutar en desarrollo (http://localhost:3000)
npm run build        # Build de producción
```

### Base de Datos
```bash
docker-compose up -d  # Iniciar PostgreSQL
docker-compose down   # Detener PostgreSQL
```

### Prisma
```bash
cd backend
npx prisma generate           # Generar cliente Prisma
npx prisma migrate dev        # Aplicar migraciones
ts-node prisma/seed.ts       # Poblar BD con datos de prueba
```

---

## 📝 Notas Adicionales

### Archivos de Configuración Importantes

- **`backend/api-spec.yaml`**: Especificación OpenAPI de los endpoints
- **`backend/ModeloDatos.md`**: Descripción del modelo de datos
- **`backend/ManifestoBuenasPracticas.md`**: Guía de buenas prácticas
- **`backend/prisma/schema.prisma`**: Esquema de base de datos
- **`.env`**: Variables de entorno (no versionado)

### Puertos por Defecto

- **Frontend**: `3000`
- **Backend**: `3010`
- **PostgreSQL**: `5432`

### Seguridad

- CORS configurado para `http://localhost:3000`
- Validación de tipos de archivo en uploads (solo PDF/DOCX)
- Validación de datos de entrada según esquema OpenAPI

---

## 📚 Referencias

- [Documentación Prisma](https://www.prisma.io/docs)
- [Documentación Express](https://expressjs.com/)
- [Documentación React](https://react.dev/)
- [OpenAPI Specification](https://swagger.io/specification/)

---

**Última actualización**: Generada automáticamente basada en el análisis del código fuente.

