# Especificación: Cobros QR

**Rama**: `001-cobros-qr`
**Creada**: 2026-12-01
**Estado**: Implementada (v1.0.0)
**Pedido original**: "Necesitamos una API sencilla para que un comercio genere un cobro QR, consulte en qué estado está y se registre cuando el cliente lo paga."

## Escenarios de usuario y pruebas

### Historia 1 - Crear un cobro (Prioridad: P1)

Como comercio quiero generar un cobro con un monto y una glosa para que mi cliente pueda pagarlo.

**Por qué esta prioridad**: sin cobros no existe el resto del producto.

**Prueba independiente**: se crea un cobro y se recibe su identificador en estado PENDIENTE.

**Escenarios de aceptación**:

1. **Dado** un monto de Bs 150,50 y la glosa "Pedido 1024", **cuando** el comercio crea el cobro, **entonces** recibe un cobro con identificador único en estado PENDIENTE.
2. **Dado** un monto de cero, negativo o con más de 2 decimales, **cuando** el comercio crea el cobro, **entonces** el sistema lo rechaza indicando que el monto no es válido.
3. **Dada** una glosa vacía o de más de 60 caracteres, **cuando** el comercio crea el cobro, **entonces** el sistema lo rechaza indicando que la glosa no es válida.

### Historia 2 - Consultar un cobro (Prioridad: P2)

Como comercio quiero consultar un cobro para saber si ya fue pagado.

**Por qué esta prioridad**: el comercio necesita confirmar el pago antes de entregar el producto.

**Prueba independiente**: se consulta un cobro recién creado y se obtienen sus datos.

**Escenarios de aceptación**:

1. **Dado** un cobro existente, **cuando** el comercio lo consulta por su identificador, **entonces** recibe monto, glosa, estado y fecha de creación.
2. **Dado** un identificador que no existe, **cuando** el comercio lo consulta, **entonces** el sistema responde que el cobro no existe.

### Historia 3 - Registrar el pago (Prioridad: P3)

Como plataforma quiero marcar un cobro como pagado cuando el cliente completa el pago.

**Por qué esta prioridad**: cierra el ciclo del cobro, pero depende de las historias 1 y 2.

**Prueba independiente**: se paga un cobro pendiente y al consultarlo aparece como PAGADO.

**Escenarios de aceptación**:

1. **Dado** un cobro PENDIENTE, **cuando** se registra su pago, **entonces** pasa a PAGADO y guarda la fecha de pago.
2. **Dado** un cobro ya PAGADO, **cuando** se intenta pagar otra vez, **entonces** el sistema lo rechaza y el cobro no cambia.

### Casos límite

- Petición con un cuerpo que no es JSON válido: se rechaza como dato inválido.
- Glosa con espacios al inicio o al final: se guarda sin esos espacios.

## Requisitos

### Requisitos funcionales

- **RF-001**: El sistema DEBE permitir crear un cobro con monto y glosa.
- **RF-002**: El sistema DEBE aceptar solo montos mayores a 0 con hasta 2 decimales.
- **RF-003**: El sistema DEBE exigir una glosa de 1 a 60 caracteres.
- **RF-004**: Todo cobro DEBE nacer en estado PENDIENTE con un identificador único.
- **RF-005**: El sistema DEBE permitir consultar un cobro por su identificador.
- **RF-006**: El sistema DEBE permitir registrar el pago únicamente de cobros PENDIENTES.
- **RF-007**: Todo rechazo DEBE informar un código y un mensaje claro en español.

### Entidades clave

- **Cobro**: solicitud de pago de un comercio. Tiene identificador, monto (Bs), glosa, estado (PENDIENTE o PAGADO), fecha de creación y fecha de pago.

## Criterios de éxito

- **CE-001**: Un comercio puede crear y consultar un cobro en menos de 1 segundo.
- **CE-002**: El 100 % de los datos inválidos se rechaza con un mensaje que explica el motivo.
- **CE-003**: Ningún cobro puede pagarse dos veces.

## Supuestos

- Es una demostración: los cobros se guardan en memoria y se pierden al reiniciar.
- La generación de la imagen QR y la autenticación del comercio quedan fuera de alcance.
