# Plan de implementación: Anular un cobro

**Rama**: `002-anular-cobro` | **Fecha**: 2026-12-01 | **Especificación**: [spec.md](spec.md)

## Resumen

Se agrega la operación `anular` al dominio y una ruta HTTP que la expone. No se
crean archivos nuevos de código: el cambio extiende los dos módulos existentes y
reutiliza la regla "solo se opera sobre cobros PENDIENTES" que ya usa `pagar`.

## Contexto técnico

Sin cambios respecto a [001-cobros-qr](../001-cobros-qr/plan.md): Node.js 22+,
sin dependencias, almacenamiento en memoria, pruebas con `node:test`.

## Verificación de la constitución

| Principio | Cumplimiento |
|---|---|
| I. Primero la especificación | Este plan se deriva de `spec.md`, ya aprobada. |
| II. Simplicidad | Una función y una ruta nuevas; ninguna dependencia ni archivo de código nuevo. |
| III. Pruebas obligatorias | Los 6 escenarios de aceptación tienen su prueba. |
| IV. Trazabilidad | Especificación, plan, tareas y código van en un mismo Merge Request. |
| V. Lenguaje del negocio | Estado `ANULADO` y campo `motivoAnulacion`, como los nombra el negocio. |

## Archivos que cambian

```text
src/
├── cobros.js      # + anular(id, motivo) y validación del motivo
└── servidor.js    # + ruta POST /cobros/:id/anular
tests/
├── cobros.test.js # + pruebas de las reglas de anulación
└── api.test.js    # + pruebas de la ruta nueva
package.json       # versión 1.0.1
README.md          # ejemplo de uso y tabla de versiones
```

## Contrato de la API

| Operación | Petición | Respuesta |
|---|---|---|
| Anular | `POST /cobros/:id/anular` con `{ "motivo" }` | `200` con el cobro ANULADO |

Errores: reutiliza los códigos existentes.

| Código | HTTP | Cuándo |
|---|---|---|
| `VALIDACION` | 400 | Motivo vacío o de más de 100 caracteres |
| `NO_ENCONTRADO` | 404 | El cobro no existe |
| `ESTADO_INVALIDO` | 409 | El cobro está PAGADO o ya ANULADO |

## Modelo de datos

**Cobro**: `estado` admite `ANULADO` (`PENDIENTE` → `PAGADO` o `PENDIENTE` →
`ANULADO`); se agregan `motivoAnulacion` y `anuladoEn`, presentes solo si fue anulado.

## Complejidad

Sin desviaciones de la constitución.
