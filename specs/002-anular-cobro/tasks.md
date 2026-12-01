# Tareas: Anular un cobro

**Entrada**: [spec.md](spec.md) y [plan.md](plan.md)

Formato: `[ID] [Historia] Descripción con ruta de archivo`

## Fase 1: Historia 1 - Anular un cobro pendiente (P1)

- [x] T001 [H1] Pruebas de anulación y de "un cobro anulado no se paga" en `tests/cobros.test.js`
- [x] T002 [H1] Implementar `anular(id, motivo)` en `src/cobros.js`
- [x] T003 [H1] Exponer `POST /cobros/:id/anular` en `src/servidor.js`
- [x] T004 [H1] Prueba de la ruta nueva en `tests/api.test.js`

## Fase 2: Historia 2 - Proteger los cobros que no se pueden anular (P2)

- [x] T005 [H2] Pruebas de rechazo (pagado, ya anulado, motivo inválido, inexistente) en `tests/cobros.test.js`
- [x] T006 [H2] Validar el motivo y el estado PENDIENTE en `src/cobros.js`
- [x] T007 [H2] Pruebas de las respuestas 400, 404 y 409 en `tests/api.test.js`

## Fase 3: Cierre

- [x] T008 Subir la versión a 1.0.1 en `package.json`
- [x] T009 Actualizar el uso y la tabla de versiones en `README.md`
- [x] T010 Ejecutar `npm test` completo: pruebas nuevas y las de v1.0.0 sin modificar
