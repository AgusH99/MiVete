# VetTurnos

Aplicación interna para la gestión de turnos de **Veterinaria Argentina**.
La solución se desarrolla incrementalmente como un monolito modular con API REST.

## Estructura objetivo

```text
VetTurnos/
├── backend/                  # API REST: Spring Boot, Java 21 y Maven
│   └── src/main/java/com/vetturnos/
│       ├── appointment/{controller,service,repository,entity,dto,mapper}
│       ├── client/{controller,service,repository,entity,dto,mapper}
│       ├── common/{exception,health}
│       ├── config/
│       ├── medicalhistory/{controller,service,repository,entity,dto,mapper}
│       ├── pet/{controller,service,repository,entity,dto,mapper}
│       ├── security/
│       ├── service/{controller,service,repository,entity,dto,mapper}
│       ├── user/{controller,service,repository,entity,dto,mapper}
│       └── veterinarian/{controller,service,repository,entity,dto,mapper}
└── frontend/                 # SPA: React y Vite
    └── src/
        ├── assets/
        ├── components/{common,forms,layout}
        ├── hooks/
        ├── pages/{Login,Dashboard,Turnos,Clientes,Mascotas,Veterinarios,Servicios}
        ├── routes/
        ├── services/
        └── utils/
```

Las carpetas de módulos se incorporarán junto con sus funcionalidades para evitar
directorios vacíos. La etapa inicial incluye la infraestructura base, configuración
de PostgreSQL y el endpoint `GET /api/v1/health`.

## Requisitos locales

- Java 21
- Maven 3.9+
- Node.js 22.12+ (se recomienda una versión LTS actual)
- PostgreSQL accesible localmente o una base Neon

## Configuración

El backend lee la conexión desde variables de entorno:

```text
DATABASE_URL=jdbc:postgresql://localhost:5432/vetturnos
DATABASE_USERNAME=vetturnos
DATABASE_PASSWORD=<clave-local>
APP_CORS_ALLOWED_ORIGINS=http://localhost:5173
```

Para Neon, configurar `DATABASE_URL` con la URL JDBC de la instancia y las
credenciales correspondientes. No guardar credenciales reales en el repositorio.
La aplicación usa el perfil `dev` por defecto; para despliegue, activar `prod`
con `SPRING_PROFILES_ACTIVE=prod`.

El frontend permite indicar la URL base mediante `VITE_API_BASE_URL`. Copiar
`frontend/.env.example` a `frontend/.env.local` para personalizarla.

## Ejecución

En una terminal, iniciar el backend desde `backend/`:

```powershell
$env:DATABASE_URL = "jdbc:postgresql://localhost:5432/vetturnos"
$env:DATABASE_USERNAME = "vetturnos"
$env:DATABASE_PASSWORD = "<clave-local>"
mvn spring-boot:run
```

En otra terminal, iniciar el frontend desde `frontend/`:

```powershell
npm install
npm run dev
```

Abrir <http://localhost:5173>. La pantalla informa si la API responde en
<http://localhost:8080/api/v1/health>.

## Validaciones

```powershell
# Desde backend/
mvn test
mvn package

# Desde frontend/
npm run build
npm test
```

## Decisiones de la etapa inicial

- Proyectos independientes en `frontend/` y `backend/`, sin microservicios.
- Spring Boot 3.5 y Java 21, con JPA, PostgreSQL, Flyway, Bean Validation y OpenAPI.
- La conexión a la base se configura exclusivamente por entorno; no se incluyen
  credenciales ni se fuerza un proveedor local.
- React usa una instancia Axios centralizada y consulta el endpoint de salud.
- JWT, autorización por roles y módulos funcionales se implementarán en etapas
  posteriores antes de exponer operaciones de negocio.
