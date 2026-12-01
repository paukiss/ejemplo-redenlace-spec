# Plan de implementación: Cobros QR

**Rama**: `001-cobros-qr` | **Fecha**: 2026-12-01 | **Especificación**: [spec.md](spec.md)

## Resumen

API HTTP con tres operaciones (crear, consultar y pagar un cobro) sobre un registro
en memoria. Las reglas de negocio viven en un módulo de dominio sin dependencias de
HTTP, para poder probarlas de forma aislada.

## Contexto técnico

**Lenguaje/versión**: JavaScript (módulos ES) sobre Node.js 22+
**Dependencias**: ninguna; solo módulos nativos
**Almacenamiento**: en memoria (`Map`)
**Pruebas**: `node:test` y `node:assert`
**Plataforma**: servidor HTTP, puerto 3000 por defecto (`PORT`)
**Tipo de proyecto**: servicio web único

## Verificación de la constitución

| Principio | Cumplimiento |
|---|---|
| I. Primero la especificación | Este plan se deriva de `spec.md`, ya aprobada. |
| II. Simplicidad | Sin dependencias; dos módulos y un punto de entrada. |
| III. Pruebas obligatorias | Cada escenario de aceptación tiene su prueba. |
| IV. Trazabilidad | Especificación, plan, tareas y código se entregan juntos. |
| V. Lenguaje del negocio | Dominio y mensajes de error en español. |

## Estructura del proyecto

```text
src/
├── cobros.js      # Dominio: reglas de negocio del cobro
├── servidor.js    # HTTP: rutas y traducción de errores
└── index.js       # Punto de entrada: levanta el servidor
tests/
├── cobros.test.js # Pruebas de las reglas de negocio
└── api.test.js    # Pruebas de la API de extremo a extremo
```

## Contrato de la API

| Operación | Petición | Respuesta |
|---|---|---|
| Crear | `POST /cobros` con `{ "monto", "glosa" }` | `201` con el cobro |
| Consultar | `GET /cobros/:id` | `200` con el cobro |
| Pagar | `POST /cobros/:id/pagar` | `200` con el cobro PAGADO |

Errores, siempre `{ "codigo", "mensaje" }`:

| Código | HTTP | Cuándo |
|---|---|---|
| `VALIDACION` | 400 | Monto, glosa o JSON inválidos |
| `NO_ENCONTRADO` | 404 | El cobro o la ruta no existen |
| `ESTADO_INVALIDO` | 409 | El estado del cobro no admite la operación |

## Modelo de datos

**Cobro**: `id` (UUID), `monto` (número), `glosa` (texto), `estado`
(`PENDIENTE` → `PAGADO`), `creadoEn`, `pagadoEn` (solo si fue pagado).

## Complejidad

Sin desviaciones de la constitución.
