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
