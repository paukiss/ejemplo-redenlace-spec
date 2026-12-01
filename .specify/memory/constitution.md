# Constitución de Cobros QR

Reglas permanentes del proyecto. Toda persona y toda IA que trabaje en este
repositorio debe cumplirlas; cada plan se verifica contra ellas antes de escribir código.

## Principios

### I. Primero la especificación
Ningún cambio de comportamiento se programa sin una especificación aprobada en
`specs/`. La especificación describe **qué** se necesita y **por qué**, en lenguaje
de negocio y sin detalles técnicos.

### II. Simplicidad
Se construye solo lo que la especificación pide. No se agregan dependencias externas,
capas ni opciones "por si acaso". Si algo complejo es inevitable, el plan lo justifica.

### III. Pruebas obligatorias
Cada escenario de aceptación de la especificación tiene al menos una prueba
automatizada. Un cambio no está terminado si `npm test` no pasa completo.

### IV. Trazabilidad
Cada cambio llega por un Merge Request que contiene, juntos, su especificación, su
plan, sus tareas y su código. Quien revisa valida primero la especificación y
después el código.

### V. Lenguaje del negocio
La documentación, los nombres del dominio y los mensajes de error se escriben en
español, con los mismos términos que usa el negocio (cobro, glosa, anulación).

## Restricciones técnicas

- Node.js 22 o superior, usando solo módulos nativos (`node:http`, `node:test`).
- Los montos se expresan en bolivianos (Bs) con hasta 2 decimales.
- Los errores de la API responden siempre `{ "codigo", "mensaje" }`.

## Flujo de trabajo

1. `/speckit-specify` → `spec.md` (qué y por qué). Lo aprueba el negocio.
2. `/speckit-plan` → `plan.md` (cómo). Lo aprueba el equipo técnico.
3. `/speckit-tasks` → `tasks.md` (pasos ordenados).
4. `/speckit-implement` → código y pruebas, siguiendo las tareas.
5. Merge Request → revisión humana, fusión y etiqueta de versión.

## Gobierno

Esta constitución prevalece sobre cualquier otra práctica del proyecto. Se modifica
únicamente por Merge Request aprobado por el responsable técnico.

**Versión**: 1.0.0 | **Ratificada**: 2026-12-01 | **Última modificación**: 2026-12-01
