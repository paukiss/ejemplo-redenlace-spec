# Tareas: Cobros QR

**Entrada**: [spec.md](spec.md) y [plan.md](plan.md)

Formato: `[ID] [Historia] Descripción con ruta de archivo`

## Fase 1: Preparación

- [x] T001 Crear `package.json` con los comandos `start` y `test`

## Fase 2: Historia 1 - Crear un cobro (P1)

- [x] T002 [H1] Pruebas de creación y validaciones en `tests/cobros.test.js`
- [x] T003 [H1] Implementar `crear` con validación de monto y glosa en `src/cobros.js`
- [x] T004 [H1] Exponer `POST /cobros` y la traducción de errores en `src/servidor.js`
- [x] T005 [H1] Pruebas de `POST /cobros` en `tests/api.test.js`

## Fase 3: Historia 2 - Consultar un cobro (P2)

- [x] T006 [H2] Pruebas de consulta en `tests/cobros.test.js`
- [x] T007 [H2] Implementar `obtener` en `src/cobros.js`
- [x] T008 [H2] Exponer `GET /cobros/:id` en `src/servidor.js`
- [x] T009 [H2] Pruebas de `GET /cobros/:id` en `tests/api.test.js`

## Fase 4: Historia 3 - Registrar el pago (P3)

- [x] T010 [H3] Pruebas de pago en `tests/cobros.test.js`
- [x] T011 [H3] Implementar `pagar` en `src/cobros.js`
- [x] T012 [H3] Exponer `POST /cobros/:id/pagar` en `src/servidor.js`
- [x] T013 [H3] Prueba de `POST /cobros/:id/pagar` en `tests/api.test.js`

## Fase 5: Cierre

- [x] T014 Crear el punto de entrada `src/index.js`
- [x] T015 Documentar el uso en `README.md`
- [x] T016 Ejecutar `npm test` completo y etiquetar `v1.0.0`
