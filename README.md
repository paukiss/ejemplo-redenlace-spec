# Cobros QR — ejemplo de desarrollo guiado por especificaciones

Proyecto de demostración de RedEnlace para mostrar cómo se desarrolla con IA usando
**especificaciones** ([Spec Kit](https://github.com/github/spec-kit)): primero se
acuerda por escrito qué se necesita y la IA programa a partir de ese acuerdo.

El producto es una API mínima de cobros QR: crear un cobro, consultarlo, pagarlo y anularlo.

## Para qué sirve cada documento

| Documento | Pregunta que responde | Quién lo aprueba |
|---|---|---|
| [.specify/memory/constitution.md](.specify/memory/constitution.md) | ¿Qué reglas se cumplen siempre? | Responsable técnico |
| [specs/NNN/spec.md](specs/001-cobros-qr/spec.md) | ¿Qué se necesita y por qué? | Negocio |
| [specs/NNN/plan.md](specs/001-cobros-qr/plan.md) | ¿Cómo se va a construir? | Equipo técnico |
| [specs/NNN/tasks.md](specs/001-cobros-qr/tasks.md) | ¿En qué pasos y en qué orden? | Equipo técnico |
| `src/` y `tests/` | El resultado, verificado con pruebas | Revisión del Merge Request |

## Flujo de trabajo

```text
/speckit-specify  →  /speckit-plan  →  /speckit-tasks  →  /speckit-implement  →  Merge Request
     spec.md            plan.md           tasks.md          código + pruebas       revisión humana
```

Cada cambio vive en su propia rama y su propia carpeta `specs/NNN-nombre/`.

## Uso

Requiere Node.js 22 o superior. No hay dependencias que instalar.

```bash
npm start   # levanta la API en http://localhost:3000
npm test    # ejecuta las pruebas
```

```bash
curl -X POST http://localhost:3000/cobros -H "Content-Type: application/json" -d '{"monto": 150.5, "glosa": "Pedido 1024"}'
curl http://localhost:3000/cobros/<id>
curl -X POST http://localhost:3000/cobros/<id>/pagar
curl -X POST http://localhost:3000/cobros/<id>/anular -H "Content-Type: application/json" -d '{"motivo": "Monto incorrecto"}'
```

## Versiones

| Versión | Especificación | Cambio |
|---|---|---|
| v1.0.0 | [001-cobros-qr](specs/001-cobros-qr/spec.md) | Crear, consultar y pagar cobros |
| v1.0.1 | [002-anular-cobro](specs/002-anular-cobro/spec.md) | Anular cobros pendientes con motivo |
