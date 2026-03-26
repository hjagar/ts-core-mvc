# 00 - Plan Maestro: ts-core-mvc

Este documento detalla la hoja de ruta para recrear la arquitectura de ASP.NET Core MVC (.NET 10) en TypeScript. El proyecto se divide en fases evolutivas para facilitar el aprendizaje y la implementación incremental.

## Fase 1: Infraestructura de Host y Pipeline (Completada ✅)
El objetivo era establecer cómo se levanta el servidor y cómo fluyen las solicitudes.

### [User Story 1.1] Middleware de Manejo de Excepciones Global ✅
*   **Descripción**: Como desarrollador, quiero un lugar centralizado para capturar errores en el pipeline para evitar que el servidor se caiga y devolver respuestas 500 consistentes.
*   **Implementación**: Crear un middleware `ExceptionHandler` que envuelva el `next()` en un `try/catch`.
*   **Equivalencia .NET**: `app.UseExceptionHandler()`.
*   **Documentación**: `docs/02-exception-handling.md`.

### [User Story 1.2] Abstracción de WebApplication (Builder Pattern) ✅
*   **Descripción**: Como desarrollador, quiero configurar mi servidor usando un patrón fluido similar a `WebApplication.CreateBuilder` para separar la configuración de la ejecución.
*   **Implementación**: Crear una clase `WebApplication` y `WebApplicationBuilder`.
*   **Equivalencia .NET**: `WebApplication` y `WebApplicationBuilder` (.NET 6-10).
*   **Documentación**: `docs/03-web-application-builder.md`.

---

## Fase 2: Inyección de Dependencias (DI) (Siguiente)
El motor que sustenta todo el framework de .NET.

### [User Story 2.1] Service Container Básico (Singleton/Transient)
*   **Descripción**: Como arquitecto, quiero registrar servicios y resolverlos automáticamente para desacoplar las clases y facilitar los tests.
*   **Implementación**: Crear un `ServiceCollection` y un `ServiceProvider`.
*   **Equivalencia .NET**: `IServiceCollection` e `IServiceProvider`.

---

## Fase 3: Enrutamiento (Routing)
Determinar qué código debe ejecutarse basándose en la URL.

### [User Story 3.1] Router Middleware (Pattern Matching)
*   **Descripción**: Como usuario, quiero definir rutas (e.g., `/api/users`) que ejecuten funciones específicas.
*   **Implementación**: Middleware de enrutamiento que use Regex o plantillas de rutas.
*   **Equivalencia .NET**: `app.UseRouting()` y `app.MapGet()`.

---

## Fase 4: Controladores y Acciones (The MVC Core)
La capa de abstracción para el desarrollador final.

### [User Story 4.1] Base Controller y Action Discovery
*   **Descripción**: Como desarrollador, quiero organizar mi lógica en clases (Controllers) y métodos (Actions) decorados con atributos/decoradores.
*   **Implementación**: Uso de Decoradores de TypeScript (`@Controller`, `@HttpGet`) para registrar rutas automáticamente.
*   **Equivalencia .NET**: `ControllerBase`, `[ApiController]`.

### [User Story 4.2] Action Results (Resultados de Acción)
*   **Descripción**: Como desarrollador, quiero devolver objetos, JSON o strings y que el framework se encargue de serializarlos y poner el Status Code correcto.
*   **Implementación**: Clases `JsonResult`, `OkResult`, `NotFoundResult`.
*   **Equivalencia .NET**: `IActionResult`.

---

## Fase 5: Model Binding y Validación
Transformar los datos de la red en objetos de lenguaje.

### [User Story 5.1] Model Binding desde Query/Body/Route
*   **Descripción**: Como desarrollador, quiero recibir parámetros de la URL o el cuerpo del JSON directamente como argumentos en mis métodos del controlador.
*   **Implementación**: Reflección de parámetros para extraer datos del `HttpContext`.
*   **Equivalencia .NET**: `[FromQuery]`, `[FromBody]`.

---

## Fase 6: Filtros y Middlewares Avanzados
Extensiones al ciclo de vida de la solicitud.

### [User Story 6.1] Action Filters
*   **Descripción**: Como desarrollador, quiero ejecutar código justo antes y después de una acción del controlador (e.g., para validación de logs específicos).
*   **Implementación**: Pipeline de filtros dentro del invocador de acciones.
*   **Equivalencia .NET**: `IActionFilter`.

---

## Próximos Pasos (Backlog Inmediato)
1.  **Fase 2**: Inyección de Dependencias.
2.  **Refactor**: Implementar `ServiceCollection` en `WebApplicationBuilder`.
