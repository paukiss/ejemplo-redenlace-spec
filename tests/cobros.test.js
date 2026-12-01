import { test } from 'node:test';
import assert from 'node:assert/strict';
import { crearRegistroDeCobros } from '../src/cobros.js';

const conCodigo = (codigo) => (error) => error.codigo === codigo;

test('HU1: crea un cobro en estado PENDIENTE', () => {
  const registro = crearRegistroDeCobros();

  const cobro = registro.crear({ monto: 150.5, glosa: 'Pedido 1024' });

  assert.equal(cobro.estado, 'PENDIENTE');
  assert.equal(cobro.monto, 150.5);
  assert.equal(cobro.glosa, 'Pedido 1024');
  assert.ok(cobro.id);
  assert.ok(cobro.creadoEn);
});

test('HU1: rechaza montos inválidos', () => {
  const registro = crearRegistroDeCobros();

  for (const monto of [0, -5, 10.123, '100', undefined]) {
    assert.throws(() => registro.crear({ monto, glosa: 'Pedido' }), conCodigo('VALIDACION'));
  }
});

test('HU1: rechaza glosa vacía o de más de 60 caracteres', () => {
  const registro = crearRegistroDeCobros();

  for (const glosa of ['', '   ', 'x'.repeat(61), undefined]) {
    assert.throws(() => registro.crear({ monto: 10, glosa }), conCodigo('VALIDACION'));
  }
});

test('HU2: consulta un cobro existente', () => {
  const registro = crearRegistroDeCobros();
  const { id } = registro.crear({ monto: 20, glosa: 'Pedido' });

  assert.equal(registro.obtener(id).id, id);
});

test('HU2: consultar un cobro inexistente falla con NO_ENCONTRADO', () => {
  const registro = crearRegistroDeCobros();

  assert.throws(() => registro.obtener('no-existe'), conCodigo('NO_ENCONTRADO'));
});

test('HU3: paga un cobro pendiente', () => {
  const registro = crearRegistroDeCobros();
  const { id } = registro.crear({ monto: 20, glosa: 'Pedido' });

  const cobro = registro.pagar(id);

  assert.equal(cobro.estado, 'PAGADO');
  assert.ok(cobro.pagadoEn);
});

test('HU3: no se puede pagar dos veces el mismo cobro', () => {
  const registro = crearRegistroDeCobros();
  const { id } = registro.crear({ monto: 20, glosa: 'Pedido' });
  registro.pagar(id);

  assert.throws(() => registro.pagar(id), conCodigo('ESTADO_INVALIDO'));
});

test('002 HU1: anula un cobro pendiente y guarda el motivo', () => {
  const registro = crearRegistroDeCobros();
  const { id } = registro.crear({ monto: 20, glosa: 'Pedido' });

  const cobro = registro.anular(id, '  Monto incorrecto  ');

  assert.equal(cobro.estado, 'ANULADO');
  assert.equal(cobro.motivoAnulacion, 'Monto incorrecto');
  assert.ok(cobro.anuladoEn);
});

test('002 HU1: un cobro anulado no se puede pagar', () => {
  const registro = crearRegistroDeCobros();
  const { id } = registro.crear({ monto: 20, glosa: 'Pedido' });
  registro.anular(id, 'Pedido cancelado');

  assert.throws(() => registro.pagar(id), conCodigo('ESTADO_INVALIDO'));
  assert.equal(registro.obtener(id).estado, 'ANULADO');
});

test('002 HU2: un cobro pagado no se puede anular', () => {
  const registro = crearRegistroDeCobros();
  const { id } = registro.crear({ monto: 20, glosa: 'Pedido' });
  registro.pagar(id);

  assert.throws(() => registro.anular(id, 'Monto incorrecto'), conCodigo('ESTADO_INVALIDO'));
  assert.equal(registro.obtener(id).estado, 'PAGADO');
});

test('002 HU2: anular dos veces conserva el motivo original', () => {
  const registro = crearRegistroDeCobros();
  const { id } = registro.crear({ monto: 20, glosa: 'Pedido' });
  registro.anular(id, 'Monto incorrecto');

  assert.throws(() => registro.anular(id, 'Otro motivo'), conCodigo('ESTADO_INVALIDO'));
  assert.equal(registro.obtener(id).motivoAnulacion, 'Monto incorrecto');
});

test('002 HU2: rechaza motivo vacío o de más de 100 caracteres', () => {
  const registro = crearRegistroDeCobros();
  const { id } = registro.crear({ monto: 20, glosa: 'Pedido' });

  for (const motivo of ['', '   ', 'x'.repeat(101), undefined]) {
    assert.throws(() => registro.anular(id, motivo), conCodigo('VALIDACION'));
  }
  assert.equal(registro.obtener(id).estado, 'PENDIENTE');
});

test('002 HU2: anular un cobro inexistente falla con NO_ENCONTRADO', () => {
  const registro = crearRegistroDeCobros();

  assert.throws(() => registro.anular('no-existe', 'Monto incorrecto'), conCodigo('NO_ENCONTRADO'));
});
