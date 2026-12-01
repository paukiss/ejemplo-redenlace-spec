# Especificación: Anular un cobro

**Rama**: `002-anular-cobro`
**Creada**: 2026-12-01
**Estado**: Implementada (v1.0.1)
**Pedido original**: "Los comercios se equivocan al generar cobros (monto incorrecto, pedido cancelado) y hoy el cobro queda abierto. Necesitamos que puedan anularlo, indicando el motivo, siempre que todavía no esté pagado."

## Escenarios de usuario y pruebas

### Historia 1 - Anular un cobro pendiente (Prioridad: P1)

Como comercio quiero anular un cobro que generé por error para que mi cliente ya no pueda pagarlo.

**Por qué esta prioridad**: es el pedido del negocio; evita pagos sobre cobros equivocados.

**Prueba independiente**: se crea un cobro, se anula con un motivo y al consultarlo aparece como ANULADO.

**Escenarios de aceptación**:

1. **Dado** un cobro PENDIENTE, **cuando** el comercio lo anula con el motivo "Monto incorrecto", **entonces** el cobro pasa a ANULADO y guarda el motivo y la fecha de anulación.
2. **Dado** un cobro ANULADO, **cuando** se intenta pagar, **entonces** el sistema lo rechaza y el cobro sigue ANULADO.

### Historia 2 - Proteger los cobros que no se pueden anular (Prioridad: P2)

Como plataforma quiero impedir anulaciones indebidas para que el dinero ya cobrado no quede sin respaldo.

**Por qué esta prioridad**: sin estas reglas, la anulación generaría descuadres.

**Prueba independiente**: se intenta anular un cobro pagado y el sistema lo rechaza sin modificarlo.

**Escenarios de aceptación**:

1. **Dado** un cobro PAGADO, **cuando** se intenta anular, **entonces** el sistema lo rechaza y el cobro sigue PAGADO.
2. **Dado** un cobro ya ANULADO, **cuando** se intenta anular otra vez, **entonces** el sistema lo rechaza y conserva el motivo original.
3. **Dado** un motivo vacío o de más de 100 caracteres, **cuando** se intenta anular, **entonces** el sistema lo rechaza y el cobro sigue PENDIENTE.
4. **Dado** un identificador que no existe, **cuando** se intenta anular, **entonces** el sistema responde que el cobro no existe.

### Casos límite

- Motivo con espacios al inicio o al final: se guarda sin esos espacios.

## Requisitos

### Requisitos funcionales

- **RF-001**: El sistema DEBE permitir anular un cobro indicando un motivo.
- **RF-002**: El sistema DEBE anular únicamente cobros en estado PENDIENTE.
- **RF-003**: El sistema DEBE exigir un motivo de 1 a 100 caracteres.
- **RF-004**: Un cobro ANULADO DEBE conservar el motivo y la fecha de anulación.
- **RF-005**: Un cobro ANULADO NO DEBE poder pagarse.
- **RF-006**: Lo entregado en v1.0.0 (crear, consultar y pagar) DEBE seguir funcionando igual.

### Entidades clave

- **Cobro**: suma el estado ANULADO, el motivo de anulación y la fecha de anulación.

## Criterios de éxito

- **CE-001**: Un comercio puede anular un cobro pendiente en una sola operación.
- **CE-002**: Ningún cobro PAGADO puede terminar ANULADO.
- **CE-003**: Todas las pruebas de v1.0.0 siguen pasando sin modificarse.

## Supuestos

- La anulación es definitiva: un cobro anulado no se reactiva; se genera uno nuevo.
- La devolución de un cobro ya pagado es otro proceso y queda fuera de alcance.
